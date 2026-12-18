
import math
from functools import lru_cache
from typing import List

import numpy as np
import pandas as pd

from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.predict import (
    predict_network,
    explain_with_shap,
    explain_with_lime,
    FEATURES
)


DATASET_PATH = "backend/combined_dataset.csv"
CHUNK_SIZE = 10000


app = FastAPI(
    title="AI Banking Intrusion Detection API",
    description="Random Forest based network intrusion detection with SHAP and LIME",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


class NetworkInput(BaseModel):
    features: List[float]


# -----------------------------------
# DATASET SUMMARY
# -----------------------------------

@lru_cache(maxsize=1)
def calculate_dataset_summary():

    total_records = 0
    normal_records = 0
    intrusion_records = 0
    valid_records = 0

    for chunk in pd.read_csv(
        DATASET_PATH,
        chunksize=50000,
        low_memory=False
    ):

        chunk.columns = chunk.columns.str.strip()

        total_records += len(chunk)

        labels = chunk["Label"].astype(str).str.strip()

        normal_records += int((labels == "Normal").sum())
        intrusion_records += int((labels == "Intrusion").sum())

        feature_data = chunk[FEATURES].apply(
            pd.to_numeric,
            errors="coerce"
        )

        values = feature_data.to_numpy(dtype=float)

        valid_mask = np.isfinite(values).all(axis=1)

        valid_records += int(valid_mask.sum())

    return {
        "dataset": "CIC-IDS-2017",
        "total_records": total_records,
        "normal_records": normal_records,
        "intrusion_records": intrusion_records,
        "valid_records": valid_records,
        "invalid_records": total_records - valid_records,
        "feature_count": len(FEATURES),
        "model": "Random Forest",
        "explainability": ["SHAP", "LIME"]
    }


@app.get("/dataset/summary")
def dataset_summary():

    try:
        return calculate_dataset_summary()

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Unable to calculate dataset summary: {str(error)}"
        )


# -----------------------------------
# HELPER FUNCTIONS
# -----------------------------------

def clean_record(row):

    result = {}

    for feature in FEATURES:

        value = pd.to_numeric(
            row[feature],
            errors="coerce"
        )

        if pd.isna(value) or not math.isfinite(float(value)):
            return None

        result[feature] = float(value)

    return result


def get_network_by_id(network_id: int):

    row_offset = 0

    for chunk in pd.read_csv(
        DATASET_PATH,
        usecols=FEATURES + ["Label"],
        chunksize=CHUNK_SIZE,
        low_memory=False
    ):

        chunk.columns = chunk.columns.str.strip()

        if row_offset <= network_id < row_offset + len(chunk):

            local_index = network_id - row_offset

            return chunk.iloc[local_index]

        row_offset += len(chunk)

    return None


def get_selected_network_data(network_id: int):

    if network_id < 0:
        raise HTTPException(
            status_code=400,
            detail="Invalid network ID"
        )

    row = get_network_by_id(network_id)

    if row is None:
        raise HTTPException(
            status_code=404,
            detail="Network record not found"
        )

    feature_values = clean_record(row)

    if feature_values is None:
        raise HTTPException(
            status_code=422,
            detail="This network has missing or invalid feature values"
        )

    return row, feature_values


# -----------------------------------
# HOME AND HEALTH
# -----------------------------------

@app.get("/")
def home():

    return {
        "message": "AI Banking Intrusion Detection API is running",
        "model": "Random Forest",
        "explainability": ["SHAP", "LIME"],
        "status": "ready"
    }


@app.get("/health")
def health():

    return {
        "status": "healthy"
    }


# -----------------------------------
# MANUAL PREDICTION API
# -----------------------------------

@app.post("/predict")
def detect_intrusion(network: NetworkInput):

    if len(network.features) != len(FEATURES):

        raise HTTPException(
            status_code=400,
            detail=f"Expected {len(FEATURES)} features"
        )

    if not all(math.isfinite(value) for value in network.features):

        raise HTTPException(
            status_code=400,
            detail="All feature values must be finite numbers"
        )

    network_data = dict(
        zip(FEATURES, network.features)
    )

    prediction, confidence = predict_network(network_data)

    return {
        "prediction": str(prediction),
        "confidence": confidence,
        "alert": (
            "Normal network traffic"
            if prediction == "Normal"
            else "INTRUSION DETECTED!"
        )
    }


# -----------------------------------
# NETWORK BATCH - BROWSE RECORDS
# -----------------------------------

@app.get("/dataset/networks")
def get_dataset_networks(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100)
):

    results = []
    row_offset = 0

    for chunk in pd.read_csv(
        DATASET_PATH,
        usecols=FEATURES + ["Label"],
        chunksize=CHUNK_SIZE,
        low_memory=False
    ):

        chunk.columns = chunk.columns.str.strip()

        chunk_start = row_offset
        chunk_end = row_offset + len(chunk)

        if chunk_end <= skip:

            row_offset = chunk_end
            continue

        start_position = max(
            0,
            skip - chunk_start
        )

        for local_index in range(
            start_position,
            len(chunk)
        ):

            row = chunk.iloc[local_index]

            feature_values = clean_record(row)

            results.append({
                "network_id": row_offset + local_index,
                "actual_label": str(row["Label"]).strip(),
                "can_predict": feature_values is not None,
                "features": feature_values
            })

            if len(results) >= limit:
                break

        row_offset = chunk_end

        if len(results) >= limit:
            break

    return {
        "skip": skip,
        "limit": limit,
        "total_returned": len(results),
        "networks": results
    }


# -----------------------------------
# PREDICT SELECTED NETWORK
# -----------------------------------

@app.post("/dataset/networks/{network_id}/predict")
def predict_selected_network(network_id: int):

    row, feature_values = get_selected_network_data(network_id)

    prediction, confidence = predict_network(feature_values)

    return {
        "network_id": network_id,
        "actual_label": str(row["Label"]).strip(),
        "prediction": str(prediction),
        "confidence": confidence,
        "alert": (
            "Normal network traffic"
            if prediction == "Normal"
            else "INTRUSION DETECTED!"
        ),
        "features": feature_values
    }


# -----------------------------------
# SHAP EXPLANATION
# -----------------------------------

@app.post("/dataset/networks/{network_id}/shap")
def shap_selected_network(network_id: int):

    _, feature_values = get_selected_network_data(network_id)

    try:

        result = explain_with_shap(feature_values)

        return {
            "network_id": network_id,
            "method": "SHAP",
            **result
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"SHAP explanation failed: {str(error)}"
        )


# -----------------------------------
# LIME EXPLANATION
# -----------------------------------

@app.post("/dataset/networks/{network_id}/lime")
def lime_selected_network(network_id: int):

    _, feature_values = get_selected_network_data(network_id)

    try:

        result = explain_with_lime(feature_values)

        return {
            "network_id": network_id,
            "method": "LIME",
            **result
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"LIME explanation failed: {str(error)}"
        )
