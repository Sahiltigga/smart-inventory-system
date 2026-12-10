import pandas as pd
import joblib

from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


DATA_PATH = "data/processed/training_data.csv"

MODEL_PATH = "models/demand_model.joblib"


df = pd.read_csv(DATA_PATH)

features = [
    "price",
    "day_of_week",
    "month",
    "day_of_month",
    "lag_1",
    "lag_7",
    "rolling_mean_7"
]

target = "quantity_sold"


X = df[features]
y = df[target]


# Time-based split
split_index = int(len(df) * 0.8)

X_train = X.iloc[:split_index]
X_test = X.iloc[split_index:]

y_train = y.iloc[:split_index]
y_test = y.iloc[split_index:]


model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)


print("Training model...")

model.fit(X_train, y_train)


predictions = model.predict(X_test)


mae = mean_absolute_error(
    y_test,
    predictions
)

rmse = mean_squared_error(
    y_test,
    predictions
) ** 0.5

r2 = r2_score(
    y_test,
    predictions
)


print("\nModel Results")
print("--------------------")

print("MAE:", mae)
print("RMSE:", rmse)
print("R2:", r2)


joblib.dump(
    model,
    MODEL_PATH
)

print("\nModel saved to:")
print(MODEL_PATH)