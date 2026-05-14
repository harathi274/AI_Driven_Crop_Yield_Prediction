import pandas as pd
import os

data_folder = 'C:/Users/harat/OneDrive/Desktop/AI_Driven_Crop Yield_Prediction/Data'

for file in os.listdir(data_folder):
    if file.endswith('.csv'):
        try:
            df = pd.read_csv(os.path.join(data_folder, file))
            print(f"--- {file} ---")
            print(df.columns.tolist())
            print()
        except Exception as e:
            print(f"Error reading {file}: {e}")

