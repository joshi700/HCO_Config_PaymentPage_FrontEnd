import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import BackToHub from './BackToHub.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <BackToHub />
  </React.StrictMode>
);
