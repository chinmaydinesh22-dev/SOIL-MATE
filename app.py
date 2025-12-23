from flask import Flask, jsonify, request
from flask_cors import CORS  # Import CORS for cross-origin requests
import random
import joblib

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Load the crop prediction model
try:
    with open('crop_prediction_model.pkl', 'rb') as f:
        model = joblib.load(f)
except FileNotFoundError:
    print("Error: The crop prediction model file 'crop_prediction_model.pkl' is not found!")
    exit(1)

# Simulate soil data function for now (Replace with real sensor data later)
def get_soil_data():
    soil_data = {
        'moisture': random.randint(30, 80),  # Simulating moisture data
        'temperature': random.randint(15, 30),  # Simulating temperature data
        'ph': round(random.uniform(5.5, 7.5), 1),  # Simulating pH data
        'nitrogen': random.randint(20, 60),  # Simulating nitrogen levels
        'phosphorus': random.randint(10, 50),  # Simulating phosphorus levels
        'potassium': random.randint(10, 40)  # Simulating potassium levels
    }
    return soil_data

@app.route('/predict-crop', methods=['POST'])
def predict_crop_route():
    try:
        # Normally, you would retrieve real-time data from the request (sensor data)
        # For testing, we are using the `get_soil_data()` function
        soil_data = get_soil_data()
        
        # Prepare the data for prediction
        prediction = model.predict([[
            soil_data['moisture'],
            soil_data['temperature'],
            soil_data['ph'],
            soil_data['nitrogen'],
            soil_data['phosphorus'],
            soil_data['potassium']
        ]])
        
        # Return the crop prediction along with soil data
        return jsonify({
            'crop': prediction[0],  # Predicted crop based on the model
            'soil_data': soil_data  # Returning the simulated soil data
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/get-soil-data', methods=['GET'])
def get_soil_data_route():
    try:
        # Simulate soil data retrieval
        soil_data = get_soil_data()
        return jsonify({'soil_data': soil_data})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
