// Derleme sırasında çalışır (scripts/prerender.js): adresin kendi dilindeki sayfasını, ekrandaki bileşenlerle üretir.
// Statik HTML böylece ayrı bir metin listesine değil, sayfanın kendisine dayanır.
import React from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import App from './App';

export async function renderPage(path: string, language: 'tr' | 'en' = 'tr'): Promise<string> {
  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <HelmetProvider>
      <LanguageProvider initialLanguage={language}>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </LanguageProvider>
    </HelmetProvider>,
    // Büyük sayfalar da tek parça, yerinde yazılsın.
    { progressiveChunkSize: Number.POSITIVE_INFINITY, onError: error => { errors.push(error); } },
  );
  const html = await new Response(prelude).text();
  if (errors.length) throw errors[0];
  return html;
}
