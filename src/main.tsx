import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import App from './App';
import './index.css';
import './components/AuthorProfilePage.css';

async function renderApp() {
  // Keep the prerendered article visible during the profile chunk download.
  const profile = document.head.querySelector('script[data-prerender-profile]');
  const InitialAuthorProfile = profile
    ? (await import('./components/AuthorProfilePage')).AuthorProfilePage
    : undefined;

  // React 19 hoists SEO tags. Remove the template copies before Helmet owns the head.
  document.head.querySelectorAll('meta[data-rh], link[data-rh], script[data-prerender-article], script[data-prerender-organization], script[data-prerender-profile]').forEach(tag => tag.remove());

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <HelmetProvider>
        <LanguageProvider>
          <BrowserRouter>
            <App InitialAuthorProfile={InitialAuthorProfile} />
          </BrowserRouter>
        </LanguageProvider>
      </HelmetProvider>
    </React.StrictMode>
  );
}

void renderApp();
