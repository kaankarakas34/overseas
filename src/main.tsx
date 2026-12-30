import React, { startTransition, useLayoutEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import App from './App';
import './lib/leadSource';
import './index.css';
import './components/AuthorProfilePage.css';

async function renderApp() {
  // Keep the prerendered article visible during the profile chunk download.
  const profile = document.head.querySelector('script[data-prerender-profile]');
  const InitialAuthorProfile = profile
    ? (await import('./components/AuthorProfilePage')).AuthorProfilePage
    : undefined;

  // React 19 hoists SEO tags. The template copies stay until the first page is on screen, so the head never lacks a canonical.
  const templateTags = document.head.querySelectorAll('title[data-rh], meta[data-rh], link[data-rh], script[data-prerender-schema], script[data-prerender-profile]');
  const TemplateTagCleanup = () => {
    useLayoutEffect(() => templateTags.forEach(tag => tag.remove()), []);
    return null;
  };

  document.documentElement.dataset.firstView = '';

  // Sayfa hazır olana kadar statik HTML ekranda kalır (PageLoadingFallback ilk açılışta bekletir).
  const root = ReactDOM.createRoot(document.getElementById('root')!);
  startTransition(() => root.render(
    <React.StrictMode>
      <TemplateTagCleanup />
      <HelmetProvider>
        <LanguageProvider>
          <BrowserRouter>
            <App InitialAuthorProfile={InitialAuthorProfile} />
          </BrowserRouter>
        </LanguageProvider>
      </HelmetProvider>
    </React.StrictMode>
  ));
}

// WhatsApp ve telefon bağlantıları hangi sayfada olursa olsun tek yerden sayılır.
document.addEventListener('click', event => {
  const link = (event.target as Element | null)?.closest?.('a[href*="wa.me/"], a[href^="tel:"]');
  if (!link) return;
  const name = link.getAttribute('href')!.startsWith('tel:') ? 'phone_click' : 'whatsapp_click';
  (window as any).gtag?.('event', name, {
    event_category: 'Contact',
    cta_location: link.getAttribute('data-cta') ?? (link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'page'),
  });
}, true);

void renderApp();
