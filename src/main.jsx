import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted fonts (see the file for why they live in /public/fonts).
import './styles/fonts.css';
import './styles/tokens.css';
import './index.css';
import App from './App.jsx';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}