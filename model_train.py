import os
import warnings
import json
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import joblib

warnings.filterwarnings('ignore')

DATA_DIR = "Data"
MODEL_DIR = "backend/models"
PLOTS_DIR = "backend/plots"

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(PLOTS_DIR, exist_ok=True)


def handle_missing(df):
    for col in df.columns:
        if df[col].dtype in [np.float64, np.int64]:
            df[col] = df[col].fillna(df[col].median())
        else:
            df[col] = df[col].fillna(df[col].mode()[0] if not df[col].mode().empty else "Unknown")
    return df


def evaluate_model(model, X_test, y_test):
    preds = model.predict(X_test)
    return {
        "rmse": np.sqrt(mean_squared_error(y_test, preds)),
        "mae": mean_absolute_error(y_test, preds),
        "r2": r2_score(y_test, preds)
    }


print("=" * 60)
print("LOADING DATASET")
print("=" * 60)

yield_df = pd.read_csv(os.path.join(DATA_DIR, "Yield_df.csv", "yield_df.csv"))

if 'Unnamed: 0' in yield_df.columns:
    yield_df = yield_df.drop(columns=['Unnamed: 0'])

yield_df = handle_missing(yield_df)

print(f"Columns: {yield_df.columns.tolist()}")
print(f"Shape: {yield_df.shape}")
print(yield_df.head(3))

yield_df['hg/ha_yield'] = pd.to_numeric(yield_df['hg/ha_yield'], errors='coerce')
yield_df['average_rain_fall_mm_per_year'] = pd.to_numeric(yield_df['average_rain_fall_mm_per_year'], errors='coerce')
yield_df['pesticides_tonnes'] = pd.to_numeric(yield_df['pesticides_tonnes'], errors='coerce')
yield_df['avg_temp'] = pd.to_numeric(yield_df['avg_temp'], errors='coerce')
yield_df['Year'] = pd.to_numeric(yield_df['Year'], errors='coerce')

yield_df = yield_df.dropna(subset=['hg/ha_yield'])

print(f"\nAfter cleaning: {yield_df.shape}")

le_area = LabelEncoder()
le_item = LabelEncoder()

yield_df['Area_enc'] = le_area.fit_transform(yield_df['Area'].astype(str))
yield_df['Item_enc'] = le_item.fit_transform(yield_df['Item'].astype(str))

joblib.dump(le_area, os.path.join(MODEL_DIR, "le_area.pkl"))
joblib.dump(le_item, os.path.join(MODEL_DIR, "le_item.pkl"))

feature_cols = [
    'average_rain_fall_mm_per_year',
    'pesticides_tonnes',
    'avg_temp',
    'Area_enc',
    'Item_enc',
    'Year'
]

target_col = 'hg/ha_yield'

for col in feature_cols + [target_col]:
    if col not in yield_df.columns:
        print(f"WARNING: Column '{col}' not found!")
    else:
        yield_df[col] = yield_df[col].fillna(yield_df[col].median())

X = yield_df[feature_cols]
y = yield_df[target_col]

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
joblib.dump(scaler, os.path.join(MODEL_DIR, "scaler.pkl"))

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

print(f"\nTrain size: {X_train.shape}, Test size: {X_test.shape}")

print("\n" + "=" * 60)
print("TRAINING MODELS")
print("=" * 60)

models = {
    "RandomForest": RandomForestRegressor(
        n_estimators=150,
        max_depth=20,
        min_samples_split=5,
        random_state=42,
        n_jobs=-1
    ),
    "GradientBoosting": GradientBoostingRegressor(
        n_estimators=150,
        max_depth=5,
        learning_rate=0.1,
        random_state=42
    )
}

try:
    from xgboost import XGBRegressor
    models["XGBoost"] = XGBRegressor(
        n_estimators=150,
        max_depth=8,
        learning_rate=0.1,
        random_state=42,
        objective='reg:squarederror',
        n_jobs=-1
    )
    print("XGBoost available.")
except ImportError:
    print("XGBoost not installed. Skipping.")

results = {}
for name, model in models.items():
    print(f"\nTraining {name} ...")
    model.fit(X_train, y_train)
    metrics = evaluate_model(model, X_test, y_test)
    cv_scores = cross_val_score(model, X_train, y_train, cv=5, scoring='neg_mean_squared_error')
    cv_rmse = np.sqrt(-cv_scores.mean())
    metrics['cv_rmse'] = cv_rmse
    results[name] = metrics
    print(f"  RMSE: {metrics['rmse']:.2f}")
    print(f"  MAE:  {metrics['mae']:.2f}")
    print(f"  R2:   {metrics['r2']:.4f}")
    print(f"  CV RMSE: {cv_rmse:.2f}")

print("\n" + "=" * 60)
print("MODEL COMPARISON")
print("=" * 60)

best_model_name = min(results, key=lambda k: results[k]['cv_rmse'])
print(f"Best model: {best_model_name}")
for name, m in results.items():
    marker = " <-- BEST" if name == best_model_name else ""
    print(f"  {name}: RMSE={m['rmse']:.2f}, MAE={m['mae']:.2f}, R2={m['r2']:.4f}, CV_RMSE={m['cv_rmse']:.2f}{marker}")

best_model = models[best_model_name]

model_path = os.path.join(MODEL_DIR, "crop_model.pkl")
joblib.dump(best_model, model_path)
print(f"\nSaved best model to: {model_path}")

metadata = {
    "best_model": best_model_name,
    "features": feature_cols,
    "target": target_col,
    "metrics": results,
    "yield_unit": "hg_per_hectare",
    "data_source": "Yield_df.csv"
}
with open(os.path.join(MODEL_DIR, "model_metadata.json"), "w") as f:
    json.dump(metadata, f, indent=2)

if hasattr(best_model, 'feature_importances_'):
    importances = dict(zip(feature_cols, best_model.feature_importances_.tolist()))
    with open(os.path.join(MODEL_DIR, "feature_importances.json"), "w") as f:
        json.dump(importances, f, indent=2)

print("\nTraining pipeline completed successfully!")
