import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';  // Optional, can add styles here
import App from './App';  // Main App component


ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root') // This matches the div id in index.html
);


