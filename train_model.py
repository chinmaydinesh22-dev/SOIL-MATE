import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import pickle

# Example dataset for training
data = {
    'N': [50, 30, 40, 60, 70],
    'P': [30, 20, 40, 50, 60],
    'K': [20, 30, 40, 50, 60],
    'Temperature': [22, 24, 26, 28, 30],
    'Moisture': [45, 50, 55, 60, 65],
    'pH': [6.5, 7.0, 6.8, 7.2, 6.6],
    'Crop': ['Wheat', 'Rice', 'Maize', 'Barley', 'Soybean']
}

# Load data into a DataFrame
df = pd.DataFrame(data)

# Separate features and target
X = df[['N', 'P', 'K', 'Temperature', 'Moisture', 'pH']]
y = df['Crop']

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train a RandomForestClassifier
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Predict on the test set
y_pred = model.predict(X_test)

# Evaluate the accuracy
accuracy = accuracy_score(y_test, y_pred)
print(f"Model accuracy: {accuracy:.2f}")

# Save the trained model as a pickle file
with open('crop_prediction_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("Model trained and saved as 'crop_prediction_model.pkl'")
