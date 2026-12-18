
import pandas as pd
import glob
import os

DATA_DIR = "backend/data"
OUTPUT_FILE = "backend/combined_dataset.csv"

files = glob.glob(os.path.join(DATA_DIR, "*.csv"))

dataframes = []

for file in files:
    print(f"Reading: {os.path.basename(file)}")

    df = pd.read_csv(file, skipinitialspace=True, low_memory=False)
    df.columns = df.columns.str.strip()

    dataframes.append(df)

data = pd.concat(dataframes, ignore_index=True)

# Clean column names and labels
data.columns = data.columns.str.strip()
data["Label"] = data["Label"].astype(str).str.strip()

# Convert labels into two classes
data["Label"] = data["Label"].apply(
    lambda x: "Normal" if x == "BENIGN" else "Intrusion"
)

# Remove duplicate records
data.drop_duplicates(inplace=True)

# Replace infinite values
import numpy as np
data.replace([np.inf, -np.inf], np.nan, inplace=True)

# Save combined dataset
data.to_csv(OUTPUT_FILE, index=False)

print("\nDataset preparation completed!")
print("Total records:", len(data))
print("\nClass distribution:")
print(data["Label"].value_counts())
print("\nSaved to:", OUTPUT_FILE)
