import pandas as pd
import joblib
import matplotlib.pyplot as plt

from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier


# =========================
# LOAD DATASET
# =========================

df = pd.read_csv("Backend/loan_approval_dataset.csv")

# Remove extra spaces from column names
df.columns = df.columns.str.strip()

print("Dataset Columns:")
print(df.columns)


# =========================
# PREPROCESSING
# =========================

# Features
x_data = df.drop(['loan_status', 'loan_id'], axis=1)

# Target
y_data = df['loan_status']

# Encode target column
target_encoder = LabelEncoder()
y_encoded = target_encoder.fit_transform(y_data)

# Encode categorical columns
encoder = LabelEncoder()

x_data['education'] = encoder.fit_transform(x_data['education'])
x_data['self_employed'] = encoder.fit_transform(x_data['self_employed'])

print("\nProcessed Data:")
print(x_data.head())


# =========================
# FEATURE SCALING
# =========================

scaler = StandardScaler()

x_scaled = scaler.fit_transform(x_data)


# =========================
# TRAIN TEST SPLIT
# =========================

xtrain, xtest, ytrain, ytest = train_test_split(
    x_scaled,
    y_encoded,
    test_size=0.1,
    random_state=2
)


# =========================
# MODELS
# =========================

log_reg = LogisticRegression()

random_forest = RandomForestClassifier()

decision_tree = DecisionTreeClassifier()


# =========================
# TRAINING
# =========================

log_reg.fit(xtrain, ytrain)

random_forest.fit(xtrain, ytrain)

decision_tree.fit(xtrain, ytrain)


# =========================
# SAVE MODEL + SCALER
# =========================

joblib.dump(log_reg, "Backend/loan_model.pkl")
joblib.dump(scaler, "Backend/scaler.pkl")

print("\nModel and scaler saved successfully")


# =========================
# PREDICTIONS
# =========================

log_pred = log_reg.predict(xtest)

rf_pred = random_forest.predict(xtest)

tree_pred = decision_tree.predict(xtest)


# =========================
# ACCURACY
# =========================

log_acc = accuracy_score(ytest, log_pred)

rf_acc = accuracy_score(ytest, rf_pred)

tree_acc = accuracy_score(ytest, tree_pred)


print(f"\nLogistic Regression Accuracy: {log_acc * 100:.2f}%")

print(f"Random Forest Accuracy: {rf_acc * 100:.2f}%")

print(f"Decision Tree Accuracy: {tree_acc * 100:.2f}%")


# =========================
# GRAPH
# =========================

models = [
    "LogisticRegression",
    "RandomForest",
    "DecisionTree"
]

scores = [
    round(log_acc * 100, 2),
    round(rf_acc * 100, 2),
    round(tree_acc * 100, 2)
]

plt.figure(figsize=(10, 8))

plt.bar(
    models,
    scores,
    color="red",
    width=0.4,
    edgecolor="black"
)

plt.title(
    "Comparison Between Different Classifiers",
    fontsize=16,
    fontweight="bold",
    pad=15
)

plt.xlabel("Models", fontsize=12)

plt.ylabel("Accuracy (%)", fontsize=12)

plt.ylim(0, 100)

plt.show()


# =========================
# SAMPLE PREDICTION
# =========================

# Graduate = 0
# Not Graduate = 1

# Self employed YES = 1
# Self employed NO = 0

sample_data = pd.DataFrame([[
    2,          # no_of_dependents
    0,          # education
    1,          # self_employed
    9600000,    # income_annum
    29900000,   # loan_amount
    12,         # loan_term
    778,        # cibil_score
    2400000,    # residential_assets_value
    17600000,   # commercial_assets_value
    22700000,   # luxury_assets_value
    8000000     # bank_asset_value
]], columns=[
    'no_of_dependents',
    'education',
    'self_employed',
    'income_annum',
    'loan_amount',
    'loan_term',
    'cibil_score',
    'residential_assets_value',
    'commercial_assets_value',
    'luxury_assets_value',
    'bank_asset_value'
])


# Scale input
scaled_sample = scaler.transform(sample_data)

# Predict
prediction = log_reg.predict(scaled_sample)

# Output
if prediction[0] == 0:
    print("\nLoan Approved")
else:
    print("\nLoan Rejected")