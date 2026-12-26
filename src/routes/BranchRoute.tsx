import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { JsonLdSchema } from '../components/JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';
import { BranchDetailPage } from '../components/BranchDetailPage';
import { branchFor } from '../i18n/extraBranches.en';

// Branch Wrapper
export const BranchPageWrapper: React.FC<{ slug?: string; onOpenConsultation: () => void }> = ({ slug: propSlug, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  const { branchSlug } = useParams<{ branchSlug: string }>();
  const navigate = useNavigate();
  const activeSlug = propSlug || branchSlug || 'sac-ekimi-reklam-ajansi';
  const branch = branchFor(activeSlug, isEn);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlug]);

  return (
    <>
      {branch && (
        <>
          <SEOHead
            title={branch.seoTitle}
            description={branch.metaDesc}
            canonicalUrl={`https://www.overseas.marketing/${branch.slug}`}
          />
          <JsonLdSchema type="branch" branch={branch} />
        </>
      )}
      <BranchDetailPage
        slug={activeSlug}
        onBackToHome={() => navigate('/')}
        onSelectBranch={(slug) => navigate(`/${slug}`)}
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
};
