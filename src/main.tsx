import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App/></React.StrictMode>
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        updateViaCache: 'none'
      });
      await registration.update();
      navigator.serviceWorker.addEventListener(
        'controllerchange',
        () => window.location.reload(),
        {once: true}
      );
    } catch (error) {
      console.error('PianoFlow update check failed:', error);
    }
  });
}
