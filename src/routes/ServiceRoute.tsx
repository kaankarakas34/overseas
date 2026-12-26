import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { JsonLdSchema } from '../components/JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';
import { ServiceDetailPage } from '../components/ServiceDetailPage';
import { MASTER_SERVICES } from '../data/masterPlanData';
import { findServiceEn } from '../i18n/rootServices.en';
import { getServicePath, ROOT_CANONICAL_SERVICE_IDS } from './servicePath';

export const ServicePageWrapper: React.FC<{ serviceIdProp?: string; onOpenConsultation: () => void }> = ({ serviceIdProp, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const activeServiceId = serviceIdProp || serviceId || 'performans-pazarlama';
  const service = (isEn && findServiceEn(activeServiceId)) || MASTER_SERVICES.find((s) => s.id === activeServiceId);

  const canonicalUrl = service && (
    'https://www.overseas.marketing'
    + (ROOT_CANONICAL_SERVICE_IDS.has(service.id) ? '/' : '/hizmetler/')
    + service.id
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeServiceId]);

  return (
    <>
      {service && (
        <>
          <SEOHead
            title={service.seoTitle || `${service.title} | Overseas Marketing`}
            description={service.metaDesc || service.shortDesc}
            canonicalUrl={canonicalUrl}
          />
          <JsonLdSchema type="service" service={service} customUrl={canonicalUrl} />
        </>
      )}
      <ServiceDetailPage
        serviceId={activeServiceId}
        onBackToHome={() => navigate('/')}
        onSelectService={(id) => navigate(getServicePath(id))}
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
};
