
import pandas as pd
import numpy as np
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# Dataset
data = pd.read_csv("backend/combined_dataset.csv", low_memory=False)
data.columns = data.columns.str.strip()

# 12 selected CICIDS2017 features
FEATURES = [
    "Flow Duration",
    "Total Fwd Packets",
    "Total Backward Packets",
    "Total Length of Fwd Packets",
    "Total Length of Bwd Packets",
    "Flow Bytes/s",
    "Flow Packets/s",
    "Flow IAT Mean",
    "Packet Length Mean",
    "SYN Flag Count",
    "ACK Flag Count",
    "Init_Win_bytes_forward"
]

TARGET = "Label"

# Clean data
data = data[FEATURES + [TARGET]]
data.replace([np.inf, -np.inf], np.nan, inplace=True)
data.dropna(inplace=True)

# Balanced sample for manageable training
data = data.groupby(TARGET, group_keys=False).apply(
    lambda x: x.sample(n=min(len(x), 200000), random_state=42)
)

X = data[FEATURES]
y = data[TARGET]

print("Training records:", len(data))
print("Class distribution:")
print(y.value_counts())

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=20,
    class_weight="balanced",
    random_state=42,
    n_jobs=-1
)

print("\nTraining Random Forest...")
model.fit(X_train, y_train)

# Evaluation
predictions = model.predict(X_test)

print("\nAccuracy:", accuracy_score(y_test, predictions))
print("\nClassification Report:")
print(classification_report(y_test, predictions))
print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions))

# Save model
os.makedirs("backend/models", exist_ok=True)

joblib.dump(model, "backend/models/random_forest.pkl")
joblib.dump(FEATURES, "backend/models/features.pkl")

print("\nModel saved successfully!")
