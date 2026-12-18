
import joblib
import pandas as pd
import numpy as np

from functools import lru_cache

model = joblib.load("backend/models/random_forest.pkl")
FEATURES = joblib.load("backend/models/features.pkl")

DATASET_PATH = "backend/combined_dataset.csv"


def predict_network(network_data):
    input_data = pd.DataFrame([network_data], columns=FEATURES)

    prediction = model.predict(input_data)[0]
    probabilities = model.predict_proba(input_data)[0]

    return prediction, round(float(max(probabilities)) * 100, 2)


@lru_cache(maxsize=1)
def get_shap_explainer():
    import shap
    return shap.TreeExplainer(model)


def explain_with_shap(network_data):
    input_data = pd.DataFrame([network_data], columns=FEATURES)

    explainer = get_shap_explainer()
    shap_values = explainer.shap_values(input_data)

    prediction = model.predict(input_data)[0]
    class_index = list(model.classes_).index(prediction)

    values = np.asarray(shap_values)

    if values.ndim == 3:
        contributions = values[0, :, class_index]
    elif isinstance(shap_values, list):
        contributions = np.asarray(shap_values[class_index])[0]
    elif values.ndim == 2:
        if values.shape[0] == len(model.classes_):
            contributions = values[class_index]
        else:
            contributions = values[0]
    else:
        raise ValueError("Unexpected SHAP output format.")

    results = [
        {
            "feature": feature,
            "value": float(network_data[feature]),
            "contribution": round(float(contribution), 6)
        }
        for feature, contribution in zip(FEATURES, contributions)
    ]

    results.sort(
        key=lambda item: abs(item["contribution"]),
        reverse=True
    )

    return {
        "network_prediction": str(prediction),
        "explanations": results
    }


@lru_cache(maxsize=1)
def get_lime_explainer():
    from lime.lime_tabular import LimeTabularExplainer

    samples = []

    for chunk in pd.read_csv(
        DATASET_PATH,
        usecols=FEATURES,
        chunksize=10000,
        low_memory=False
    ):
        chunk.columns = chunk.columns.str.strip()

        chunk = chunk.replace(
            [np.inf, -np.inf], np.nan
        ).dropna()

        if not chunk.empty:
            samples.append(
                chunk.sample(
                    n=min(500, len(chunk)),
                    random_state=42
                )
            )

        if sum(len(sample) for sample in samples) >= 5000:
            break

    if not samples:
        raise ValueError("No valid training records available for LIME.")

    training_data = pd.concat(samples).iloc[:5000].to_numpy()

    return LimeTabularExplainer(
        training_data=training_data,
        feature_names=FEATURES,
        class_names=[str(value) for value in model.classes_],
        mode="classification",
        discretize_continuous=True,
        random_state=42
    )


def explain_with_lime(network_data):
    input_data = pd.DataFrame([network_data], columns=FEATURES)
    input_values = input_data.iloc[0].to_numpy(dtype=float)

    explainer = get_lime_explainer()

    explanation = explainer.explain_instance(
        data_row=input_values,
        predict_fn=lambda values: model.predict_proba(
            pd.DataFrame(values, columns=FEATURES)
        ),
        num_features=len(FEATURES),
        labels=[list(model.classes_).index(model.predict(input_data)[0])]
    )

    predicted_class = model.predict(input_data)[0]
    class_index = list(model.classes_).index(predicted_class)

    results = []

    for feature_index, contribution in explanation.local_exp[class_index]:
        results.append({
            "feature": FEATURES[feature_index],
            "value": float(input_values[feature_index]),
            "contribution": round(float(contribution), 6)
        })

    results.sort(
        key=lambda item: abs(item["contribution"]),
        reverse=True
    )

    return {
        "network_prediction": str(predicted_class),
        "explanations": results
    }


if __name__ == "__main__":
    data = pd.read_csv(
        DATASET_PATH,
        low_memory=False
    )

    data.columns = data.columns.str.strip()

    data = data[FEATURES + ["Label"]].replace(
        [float("inf"), -float("inf")], float("nan")
    ).dropna()

    samples = pd.concat([
        data[data["Label"] == "Normal"].head(3),
        data[data["Label"] == "Intrusion"].head(2)
    ])

    for index, row in samples.iterrows():
        result, confidence = predict_network(row[FEATURES])

        print(f"\nNetwork Record: {index}")
        print(f"Actual: {row['Label']}")
        print(f"Predicted: {result}")
        print(f"Confidence: {confidence}%")
