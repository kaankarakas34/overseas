import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { JsonLdSchema } from '../components/JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';
import { CityDetailPage } from '../components/CityDetailPage';
import { MarketDetailPage } from '../components/MarketDetailPage';
import { MASTER_CITIES, MASTER_MARKETS } from '../data/masterPlanData';
import { MASTER_CITIES_EN, MASTER_MARKETS_EN } from '../i18n/masterPlanData.en';
import { withPlacePage } from '../data/placePages.mjs';

// Market Wrapper
export const MarketPageWrapper: React.FC<{ slug?: string; onOpenConsultation: () => void }> = ({ slug: propSlug, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  const { marketSlug } = useParams<{ marketSlug: string }>();
  const navigate = useNavigate();
  const activeSlug = propSlug || marketSlug || 'ingiltere-saglik-turizmi-reklamlari';
  const marketsList = isEn ? MASTER_MARKETS_EN : MASTER_MARKETS;
  const market = withPlacePage(marketsList.find((m) => m.slug === activeSlug) || MASTER_MARKETS.find((m) => m.slug === activeSlug), isEn);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlug]);

  return (
    <>
      {market && (
        <>
          <SEOHead
            title={market.seoTitle}
            description={market.metaDesc}
            canonicalUrl={`https://www.overseas.marketing/${market.slug}`}
          />
          <JsonLdSchema type="market" market={market} />
        </>
      )}
      <MarketDetailPage
        slug={activeSlug}
        onBackToHome={() => navigate('/')}
        onSelectMarket={(slug) => navigate(`/${slug}`)}
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
};

// City Wrapper
export const CityPageWrapper: React.FC<{ slug?: string; onOpenConsultation: () => void }> = ({ slug: propSlug, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  const { citySlug } = useParams<{ citySlug: string }>();
  const navigate = useNavigate();
  const activeSlug = propSlug || citySlug || 'istanbul-saglik-turizmi-reklam-ajansi';
  const citiesList = isEn ? MASTER_CITIES_EN : MASTER_CITIES;
  const city = withPlacePage(citiesList.find((c) => c.slug === activeSlug) || MASTER_CITIES.find((c) => c.slug === activeSlug), isEn);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlug]);

  return (
    <>
      {city && (
        <>
          <SEOHead
            title={city.seoTitle}
            description={city.metaDesc}
            canonicalUrl={`https://www.overseas.marketing/${city.slug}`}
          />
          <JsonLdSchema type="city" city={city} />
        </>
      )}
      <CityDetailPage
        slug={activeSlug}
        onBackToHome={() => navigate('/')}
        onSelectCity={(slug) => navigate(`/${slug}`)}
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
};
