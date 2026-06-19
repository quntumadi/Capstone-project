from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.linear_model import Ridge
import os

# Initialize Flask app
app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app) # Enable Cross-Origin Resource Sharing

# Route to serve the Dashboard HTML
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

# Prediction Endpoint
@app.route('/predict_expenses', methods=['POST'])
def predict_expenses():
    try:
        print("\n--- NEW PREDICTION REQUEST ---")
        request_data = request.get_json()
        expenses_data = request_data.get('expenses', [])

        print(f"Received {len(expenses_data)} expense records.")

        if not expenses_data or len(expenses_data) < 2:
            print("Error: Not enough data provided.")
            return jsonify({'error': 'Not enough data to train model'}), 400

        df = pd.DataFrame(expenses_data)
        df['date'] = pd.to_datetime(df['date'])
        df['amount'] = pd.to_numeric(df['amount'])
        
        df = df.sort_values(by='date')
        
        print(f"Date Range: {df['date'].min().date()} to {df['date'].max().date()}")

        # ==========================================
        # PART A: DAILY PREDICTION (Next Day)
        # ==========================================
        
        print("\n[Daily Prediction]")
        daily_df = df.pivot_table(
            index='date', columns='category', values='amount', aggfunc='sum', fill_value=0
        )
        daily_df = daily_df.resample('D').sum().fillna(0)
        daily_df['Total_Spent'] = daily_df.sum(axis=1)
        
        daily_df['day_of_week'] = daily_df.index.dayofweek
        daily_df['day_of_month'] = daily_df.index.day
        daily_df['moving_avg_7d'] = daily_df['Total_Spent'].rolling(window=7).mean().shift(1)
        
        daily_df['Target'] = daily_df['Total_Spent'].shift(-1)
        train_daily = daily_df.dropna()

        daily_prediction = 0
        
        if not train_daily.empty and len(train_daily) > 2:
            exclude_cols = ['Total_Spent', 'Target']
            feature_cols = [c for c in daily_df.columns if c not in exclude_cols]
            X_daily = train_daily[feature_cols]
            y_daily = train_daily['Target']
            
            model_daily = Ridge(alpha=1.0) 
            model_daily.fit(X_daily, y_daily)
            
            last_day = daily_df.iloc[[-1]].copy()
            if pd.isna(last_day['moving_avg_7d'].values[0]):
                 last_day['moving_avg_7d'] = daily_df['Total_Spent'].mean()

            last_day_features = last_day[feature_cols]
            daily_prediction = max(0, model_daily.predict(last_day_features)[0])
            print(f"Prediction: {daily_prediction:.2f}")
        else:
             print("Fallback to Mean.")
             daily_prediction = daily_df['Total_Spent'].mean()

        # ==========================================
        # PART B: MONTHLY PREDICTION (Next Month)
        # ==========================================
        
        print("\n[Monthly Prediction]")
        monthly_prediction = None
        
        # Resample to Monthly
        monthly_df = df.pivot_table(
            index='date', columns='category', values='amount', aggfunc='sum', fill_value=0
        )
        monthly_df = monthly_df.resample('ME').sum().fillna(0)
        monthly_df['Total_Spent'] = monthly_df.sum(axis=1)
        
        print(f"Processed {len(monthly_df)} months of history.")
        
        # Calculate Simple Average for Fallback
        avg_monthly_spend = monthly_df['Total_Spent'].mean()

        # Target: The Total Spending of the NEXT month
        monthly_df['Target'] = monthly_df['Total_Spent'].shift(-1)
        train_monthly = monthly_df.dropna()

        if len(monthly_df) >= 2 and not train_monthly.empty:
            feature_cols_m = [c for c in monthly_df.columns if c not in ['Total_Spent', 'Target']]
            X_monthly = train_monthly[feature_cols_m]
            y_monthly = train_monthly['Target']
            
            model_monthly = Ridge(alpha=1.0)
            model_monthly.fit(X_monthly, y_monthly)
            
            last_month_features = monthly_df.iloc[[-1]][feature_cols_m]
            monthly_prediction = max(0, model_monthly.predict(last_month_features)[0])
            
            # --- FALLBACK CHECK ---
            # If model predicts 0 (likely due to sparse data or overfitting to a 0 month), use average
            if monthly_prediction < 1:
                print("Model predicted ~0. Using Average Fallback.")
                monthly_prediction = avg_monthly_spend
            else:
                print(f"Prediction: {monthly_prediction:.2f}")
        else:
            print("Not enough data for Regression. Using Average Fallback.")
            # Fallback: If we have at least one month, use its total or the average
            if not monthly_df.empty:
                monthly_prediction = avg_monthly_spend
            else:
                monthly_prediction = 0

        return jsonify({
            'status': 'success',
            'daily_prediction': float(daily_prediction),
            'monthly_prediction': float(monthly_prediction) if monthly_prediction is not None else None
        })

    except Exception as e:
        print(f"CRITICAL ERROR: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("Server starting on http://127.0.0.1:5000")
    app.run(debug=True, port=5000)