import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fonts are self-hosted, bundled with the site: no render-blocking stylesheet
// from fonts.googleapis.com and no extra connections before the first paint.
// Only the weights the design uses; each file is split by unicode-range, so a
// browser downloads just the scripts a page actually contains.
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist/600.css';
import '@fontsource/geist-mono/400.css';
import '@fontsource/geist-mono/500.css';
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