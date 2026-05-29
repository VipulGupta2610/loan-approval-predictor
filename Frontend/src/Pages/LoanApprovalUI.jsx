import React, { useState } from "react";

export default function LoanApprovalUI() {
  const [formData, setFormData] = useState({
    no_of_dependents: "",
    education: "Graduate",
    self_employed: "No",
    income_annum: "",
    loan_amount: "",
    loan_term: "",
    cibil_score: "",
    residential_assets_value: "",
    commercial_assets_value: "",
    luxury_assets_value: "",
    bank_asset_value: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // CHANGE THIS URL WITH YOUR BACKEND API
      const response = await fetch("https://loan-approval-backend-atrs.onrender.com/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      console.log(response);
      const data = await response.json();
      console.log(data);
      setResult(data.prediction);
    } catch (error) {
      console.error(error);
      setResult("Error connecting to backend");
    }
  };

  // Helper boolean variables to make the logic cleaner
  const isApproved = result && result.includes("Approved");
  const isError = result && result.toLowerCase().includes("error");
  const isRejected = result && !isApproved && !isError;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 rounded-3xl w-full max-w-4xl p-8 sm:p-10 transition-all duration-300">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 tracking-tight mb-2">
            Loan Approval Predictor
          </h1>
          <p className="text-gray-500 font-medium">
            Enter the applicant's financial details to predict their loan status.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Dependents */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Number of Dependents</label>
            <input
              type="number"
              name="no_of_dependents"
              value={formData.no_of_dependents}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
              required
            />
          </div>

          {/* Education */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Education</label>
            <select
              name="education"
              value={formData.education}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            >
              <option>Graduate</option>
              <option>Not Graduate</option>
            </select>
          </div>

          {/* Self Employed */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Self Employed</label>
            <select
              name="self_employed"
              value={formData.self_employed}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            >
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>

          {/* Income */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Annual Income (₹)</label>
            <input
              type="number"
              name="income_annum"
              value={formData.income_annum}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
              required
            />
          </div>

          {/* Loan Amount */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Loan Amount (₹)</label>
            <input
              type="number"
              name="loan_amount"
              value={formData.loan_amount}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
              required
            />
          </div>

          {/* Loan Term */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Loan Term (Months)</label>
            <input
              type="number"
              name="loan_term"
              value={formData.loan_term}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
              required
            />
          </div>

          {/* CIBIL */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">CIBIL Score</label>
            <input
              type="number"
              name="cibil_score"
              value={formData.cibil_score}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
              required
            />
          </div>

          {/* Residential Assets */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Residential Assets Value (₹)</label>
            <input
              type="number"
              name="residential_assets_value"
              value={formData.residential_assets_value}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            />
          </div>

          {/* Commercial Assets */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Commercial Assets Value (₹)</label>
            <input
              type="number"
              name="commercial_assets_value"
              value={formData.commercial_assets_value}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            />
          </div>

          {/* Luxury Assets */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Luxury Assets Value (₹)</label>
            <input
              type="number"
              name="luxury_assets_value"
              value={formData.luxury_assets_value}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            />
          </div>

          {/* Bank Assets */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-bold text-gray-700">Bank Assets Value (₹)</label>
            <input
              type="number"
              name="bank_asset_value"
              value={formData.bank_asset_value}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-gray-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
            >
              Analyze & Predict Loan Status
            </button>
          </div>
        </form>

        {/* --- DYNAMIC RESULT SECTION --- */}
        {result && (
          <div className="mt-12 animate-fade-in-up">
            <div className="flex items-center justify-center mb-8">
              <div className="h-px bg-gray-200 flex-1"></div>
              <span className="px-4 text-sm font-bold text-gray-400 uppercase tracking-widest">
                Prediction Outcome
              </span>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>

            {/* View 1: APPROVED */}
            {isApproved && (
              <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 p-8 rounded-3xl shadow-[0_10px_40px_rgba(34,197,94,0.15)] transform transition-all duration-500 hover:scale-[1.01]">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-green-400 opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-40 h-40 bg-emerald-400 opacity-20 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/40 animate-bounce">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h2 className="text-3xl font-extrabold text-green-900 mb-2 tracking-tight">Application Approved!</h2>
                  <div className="inline-block bg-green-100 text-green-800 px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wide mb-4">
                    Status: {result}
                  </div>
                  <p className="text-green-700 font-medium max-w-md">
                    Based on the provided metrics, this applicant meets the criteria for loan approval.
                  </p>
                </div>
              </div>
            )}

            {/* View 2: REJECTED */}
            {isRejected && (
              <div className="relative overflow-hidden bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 p-8 rounded-3xl shadow-[0_10px_40px_rgba(239,68,68,0.1)] transform transition-all duration-500 hover:scale-[1.01]">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-red-400 opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-40 h-40 bg-rose-400 opacity-10 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-500/30">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </div>
                  <h2 className="text-3xl font-extrabold text-red-900 mb-2 tracking-tight">Application Declined</h2>
                  <div className="inline-block bg-red-100 text-red-800 px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wide mb-4">
                    Status: {result}
                  </div>
                  <p className="text-red-700 font-medium max-w-md">
                    The financial details provided indicate high risk. The loan application cannot be approved at this time.
                  </p>
                </div>
              </div>
            )}

            {/* View 3: ERROR */}
            {isError && (
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-3xl shadow-sm flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-5 text-gray-500 animate-pulse">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2 tracking-tight">System Notice</h2>
                <div className="text-md font-medium text-gray-600 bg-white border border-gray-100 px-6 py-3 rounded-xl shadow-sm">
                  {result}
                </div>
              </div>
            )}
            
          </div>
        )}
      </div>
    </div>
  );
}