import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import i18n from './i18n';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <HashRouter>
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-cream text-primary font-heading font-bold text-xl">{i18n.t('common.loading')}</div>}>
          <App />
        </Suspense>
      </HashRouter>
    </HelmetProvider>
  </StrictMode>,
);
