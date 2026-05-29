from  flask import Flask , request ,jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": ["https://loan-approval-frontend-27g3.onrender.com","http://localhost:5173"]}})

model = joblib.load("loan_model.pkl")
scaler = joblib.load("scaler.pkl")

@app.get("/")
def home():
    return "Welcome to home page"

@app.post("/predict")
def predict():
    
    data = request.json
    
    education = 0 if data["education"] == "Graduate" else 1
    self_employed = 1 if data["self_employed"] == "Yes" else 0
    input_data = pd.DataFrame([[
        data["no_of_dependents"],
        education, self_employed,
        data["income_annum"], 
        data["loan_amount"], 
        data["loan_term"],
        data["cibil_score"], 
        data["residential_assets_value"],
        data["commercial_assets_value"], 
        data["luxury_assets_value"],
        data["bank_asset_value"]
    ]],columns=[ 'no_of_dependents',
                'education', 
                'self_employed', 
                'income_annum', 
                'loan_amount',
                'loan_term',
                'cibil_score', 
                'residential_assets_value', 
                'commercial_assets_value',
                'luxury_assets_value', 
                'bank_asset_value' ]
                              )
    scaled_data = scaler.transform(input_data)
    prediction = model.predict(scaled_data)
    result = "Loan Approved" if prediction[0] == 0 else "Loan Rejected"
    return jsonify({
        "prediction":result
    })
    
if __name__ == "__main__":
    app.run(debug=True)