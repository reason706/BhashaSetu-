import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { MotionConfig } from 'motion/react';
import App from './App.tsx';
import './index.css';

// Guard against benign Vite HMR WebSocket rejection in preview iframe
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const msg = event.reason instanceof Error ? event.reason.message : String(event.reason || '');
    if (msg.includes('WebSocket closed without opened') || msg.includes('@vite/client')) {
      event.preventDefault();
    }
  });
}

// After an update, an open tab can ask for a page file that no longer exists. Load the new version once.
window.addEventListener('vite:preloadError', () => {
  const last = Number(sessionStorage.getItem('bhashasetu_reloaded_at') || 0);
  if (!navigator.onLine || Date.now() - last < 60000) return;
  sessionStorage.setItem('bhashasetu_reloaded_at', String(Date.now()));
  window.location.reload();
});

// Register service worker in production, and clear any stale dev SWs in development
if (import.meta.env.PROD) {
  registerSW({ immediate: true });
} else if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      void registration.unregister();
    }
  });
}

// MotionConfig "user" makes every motion/react animation respect prefers-reduced-motion
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>
);
