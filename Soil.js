import React, { useState, useEffect } from 'react';

function Soil() {
  const [soilData, setSoilData] = useState({
    moisture: 0,
    temperature: 0,
    ph: 0,
    nitrogen: 0,
    phosphorus: 0,
    potassium: 0
  });

  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [irrigationStatus, setIrrigationStatus] = useState(false); // State for irrigation system
  const [irrigationMessage, setIrrigationMessage] = useState('');

  // Moisture threshold to trigger irrigation
  const moistureThreshold = 40;

  // Fetch real-time soil data from backend
  const fetchSoilData = async () => {
    try {
      const response = await fetch('http://localhost:5000/get-soil-data', {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch soil data');
      }

      const data = await response.json();
      setSoilData(data.soil_data);
    } catch (error) {
      setError('Error fetching soil data: ' + error.message);
    }
  };

  // Handle crop prediction based on soil data
  const handlePredictCrop = async () => {
    try {
      const response = await fetch('http://localhost:5000/predict-crop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(soilData),  // Pass soil data to backend
      });

      if (!response.ok) {
        throw new Error('Failed to fetch crop prediction');
      }

      const data = await response.json();
      setPrediction(data.crop);  // Set the predicted crop
    } catch (error) {
      setError('Error predicting crop: ' + error.message);
    }
  };

  // Check soil moisture and activate irrigation if necessary
  const checkIrrigation = () => {
    if (soilData.moisture < moistureThreshold) {
      setIrrigationStatus(true);
      setIrrigationMessage('Irrigation ON: Moisture is low!');
    } else {
      setIrrigationStatus(false);
      setIrrigationMessage('Irrigation OFF: Moisture is sufficient.');
    }
  };

  // Toggle irrigation manually (for testing)
  const toggleIrrigation = () => {
    setIrrigationStatus(!irrigationStatus);
    if (!irrigationStatus) {
      setIrrigationMessage('Irrigation ON');
    } else {
      setIrrigationMessage('Irrigation OFF');
    }
  };

  useEffect(() => {
    // Fetch soil data initially
    fetchSoilData();
  }, []); // Empty array ensures it runs once on mount

  useEffect(() => {
    // Check irrigation status whenever soil data is updated
    if (soilData.moisture) {
      checkIrrigation();
    }
  }, [soilData]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', height: '100vh', background: '#f5f5f5' }}>
      <h1 style={{ textAlign: 'center', fontSize: '36px', fontWeight: 'bold', color: '#333', marginBottom: '30px' }}>
        Smart Agriculture Dashboard
      </h1>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <button
          onClick={fetchSoilData}
          style={{
            padding: '12px 25px',
            background: '#4caf50',
            color: 'white',
            fontSize: '16px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            transition: 'background 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.background = '#388e3c')}
          onMouseOut={(e) => (e.target.style.background = '#4caf50')}
        >
          Get Real-Time Soil Data
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {Object.entries(soilData).map(([key, value]) => (
          <div
            key={key}
            style={{
              padding: '15px 20px',
              borderRadius: '10px',
              width: '200px',
              textAlign: 'center',
              fontSize: '18px',
              color: '#333',
              fontWeight: 'bold',
              background: '#fff',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              textTransform: 'uppercase',
            }}
          >
            <p style={{ margin: '10px 0', fontSize: '20px', color: '#4caf50' }}>{key}</p>
            <p style={{ margin: '0', fontSize: '18px', color: '#333' }}>{value}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <button
          onClick={handlePredictCrop}
          style={{
            padding: '12px 25px',
            background: '#2196f3',
            color: 'white',
            fontSize: '16px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            transition: 'background 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.background = '#1976d2')}
          onMouseOut={(e) => (e.target.style.background = '#2196f3')}
        >
          Predict Crop
        </button>
      </div>

      {/* Predicted Crop Result */}
      {prediction && (
        <div style={{
          textAlign: 'center',
          marginTop: '30px',
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#333',
          width: 'auto',
        }}>
          <h2 style={{ margin: '0', color: '#4caf50', fontSize: '32px' }}>Predicted Crop:</h2>
          <h3 style={{ marginTop: '10px', fontSize: '36px', color: '#2196f3' }}>{prediction}</h3>
        </div>
      )}

      {/* Irrigation Status */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <p style={{ fontSize: '20px', color: irrigationStatus ? '#4caf50' : '#f44336', fontWeight: 'bold' }}>
          {irrigationMessage}
        </p>

        {/* Manually toggle irrigation system */}
        <button
          onClick={toggleIrrigation}
          style={{
            padding: '12px 25px',
            background: '#ff9800',
            color: 'white',
            fontSize: '16px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            transition: 'background 0.3s ease',
            marginTop: '10px',
          }}
          onMouseOver={(e) => (e.target.style.background = '#fb8c00')}
          onMouseOut={(e) => (e.target.style.background = '#ff9800')}
        >
          Toggle Irrigation
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{ textAlign: 'center', marginTop: '30px', color: '#f44336', fontSize: '18px' }}>
          <h3>{error}</h3>
        </div>
      )}
    </div>
  );
}

export default Soil;
