import { HEALTH_TOURISM_GUIDES, HEALTH_TOURISM_GUIDE_PATHS } from './data/healthTourismGuides.mjs';
import { DOCTOR_BRAND_EN, DOCTOR_BRAND_TR } from './data/doctorBrandPage.mjs';
import { DOCTOR_SEO_EN, DOCTOR_SEO_TR } from './data/doctorSeoGeoPage.mjs';
import { DOCTOR_LINKEDIN_EN, DOCTOR_LINKEDIN_TR } from './data/doctorLinkedinPage.mjs';
import { DOCTOR_PR_EN, DOCTOR_PR_TR } from './data/doctorPrPage.mjs';
import { DOCTOR_VIDEO_EN, DOCTOR_VIDEO_TR } from './data/socialContentGuides.mjs';
import { DOCTOR_PENALTY_EN, DOCTOR_PENALTY_TR, DOCTOR_REGULATION_EN, DOCTOR_REGULATION_TR } from './data/doctorLawGuides.mjs';
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navigate, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PartnerLogos } from './components/PartnerLogos';
import { ProblemApproach } from './components/ProblemApproach';
import { ServicesSection } from './components/ServicesSection';
import { AiVisibilitySection } from './components/AiVisibilitySection';
import { DoctorBrandingSection } from './components/DoctorBrandingSection';
import { GrowthWorkflow } from './components/GrowthWorkflow';
import { RoadmapSection } from './components/RoadmapSection';
import { ReferencesLogos } from './components/ReferencesLogos';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { NewArticlesSlider } from './components/NewArticlesSlider';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { AgencyDecisionFramework } from './components/AgencyDecisionFramework';
import { Footer } from './components/Footer';
import { GlassHome } from './components/home/GlassHome';
import { faq as homeFaq } from './components/home/homeContent';
import { ConsultationModal } from './components/ConsultationModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { SEOHead } from './components/SEOHead';
import { JsonLdSchema } from './components/JsonLdSchema';
import { MASTER_SERVICES, MASTER_BRANCHES, MASTER_MARKETS, MASTER_CITIES } from './data/masterPlanData';
import { findServiceEn } from './i18n/rootServices.en';
import { branchFor } from './i18n/extraBranches.en';
import { MASTER_MARKETS_EN, MASTER_CITIES_EN } from './i18n/masterPlanData.en';
import { withPlacePage } from './data/placePages.mjs';
import { useLanguage } from './context/LanguageContext';
import { SEO_ARTICLES, SeoArticleItem } from './data/seoArticlesData';
import { DOCTOR_ARTICLES } from './data/doctorArticlesData';

// Dynamic Code Splitting for Subpages (Improves Core Web Vitals & Bundle Size)
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage').then(m => ({ default: m.ServiceDetailPage })));
const DoctorAdvertisingAgencyPage = lazy(() => import('./components/DoctorAdvertisingAgencyPage').then(m => ({ default: m.DoctorAdvertisingAgencyPage })));
const BranchDetailPage = lazy(() => import('./components/BranchDetailPage').then(m => ({ default: m.BranchDetailPage })));
const MarketDetailPage = lazy(() => import('./components/MarketDetailPage').then(m => ({ default: m.MarketDetailPage })));
const CityDetailPage = lazy(() => import('./components/CityDetailPage').then(m => ({ default: m.CityDetailPage })));
const SeoArticlePage = lazy(() => import('./components/SeoArticlePage').then(m => ({ default: m.SeoArticlePage })));
const NotFoundPage = lazy(() => import('./components/NotFoundPage').then(m => ({ default: m.NotFoundPage })));
const B2BOutreachLandingPage = lazy(() => import('./components/B2BOutreachLandingPage').then(m => ({ default: m.B2BOutreachLandingPage })));
const HealthTourismSeoPage = lazy(() => import('./components/HealthTourismSeoPage').then(m => ({ default: m.HealthTourismSeoPage })));
const HealthcareGeoLandingPage = lazy(() => import('./components/HealthcareGeoLandingPage').then(m => ({ default: m.HealthcareGeoLandingPage })));

const ServicesDirectoryPage = lazy(() => import('./components/ServicesDirectoryPage').then(m => ({ default: m.ServicesDirectoryPage })));

// New Institutional, Authority and Conversion Pages
const AboutPage = lazy(() => import('./components/AboutPage').then(m => ({ default: m.AboutPage })));
const TeamPage = lazy(() => import('./components/TeamPage').then(m => ({ default: m.TeamPage })));
const ReferencesPage = lazy(() => import('./components/ReferencesPage').then(m => ({ default: m.ReferencesPage })));
const CaseStudiesPage = lazy(() => import('./components/CaseStudiesPage').then(m => ({ default: m.CaseStudiesPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then(m => ({ default: m.ContactPage })));
const GetQuotePage = lazy(() => import('./components/GetQuotePage').then(m => ({ default: m.GetQuotePage })));
const MethodologyPage = lazy(() => import('./components/MethodologyPage').then(m => ({ default: m.MethodologyPage })));
const SectorsPage = lazy(() => import('./components/SectorsPage').then(m => ({ default: m.SectorsPage })));
const MarketsPage = lazy(() => import('./components/MarketsPage').then(m => ({ default: m.MarketsPage })));
const BlogIndexPage = lazy(() => import('./components/BlogIndexPage').then(m => ({ default: m.BlogIndexPage })));
const AuthorsPage = lazy(() => import('./components/AuthorsPage').then(m => ({ default: m.AuthorsPage })));
const EditorialPolicyPage = lazy(() => import('./components/EditorialPolicyPage').then(m => ({ default: m.EditorialPolicyPage })));
const LazyAuthorProfilePage = lazy(() => import('./components/AuthorProfilePage').then(m => ({ default: m.AuthorProfilePage })));
const DictionaryPage = lazy(() => import('./components/DictionaryPage').then(m => ({ default: m.DictionaryPage })));
const LegalPage = lazy(() => import('./components/LegalPage').then(m => ({ default: m.LegalPage })));

// Loading Spinner for Code Splitting Suspense
const PageLoadingFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#F8FAFC]">
    <div className="w-8 h-8 border-3 border-[#446CB5] border-t-transparent rounded-full animate-spin" />
  </div>
);

// These services already publish at root-level URLs in the static build.
// The matching /hizmetler/ URLs are not production pages.
const ROOT_CANONICAL_SERVICE_IDS = new Set([
  'saglik-turizmi-dijital-pazarlama',
  'uluslararasi-hasta-kazanimi',
  'saglik-turizmi-google-ads',
  'saglik-turizmi-meta-reklamlari',
  'saglik-turizmi-landing-page',
]);

const getServicePath = (id: string) =>
  ROOT_CANONICAL_SERVICE_IDS.has(id) ? `/${id}` : `/hizmetler/${id}`;
// Service Wrapper
const ServicePageWrapper: React.FC<{ serviceIdProp?: string; onOpenConsultation: () => void }> = ({ serviceIdProp, onOpenConsultation }) => {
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

// Türkçe sayfaların kendi içeriği vardır; İngilizce sürüm yazılana kadar İngilizce ziyaretçi ilgili genel hizmeti görür.
const EN_SERVICE = { seo: 'uluslararasi-seo-hizmeti', geo: 'geo-generative-engine-optimization', ad: 'performans-pazarlama', geoAgency: 'geo-generative-engine-optimization', digital: 'saglik-turizmi-dijital-pazarlama' };
const PatientUnitGuideRoute: React.FC<{ onOpenConsultation: () => void }> = ({ onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return <HealthTourismSeoPage topic={isEn ? 'patientUnitEn' : 'patientUnit'} onOpenConsultation={onOpenConsultation} />;
};

const HealthTourismGuideRoute: React.FC<{ guide: typeof HEALTH_TOURISM_GUIDES[number]; onOpenConsultation: () => void }> = ({ guide, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return <HealthTourismSeoPage key={guide.path} guide={isEn ? guide.en : guide.tr} onOpenConsultation={onOpenConsultation} />;
};

const HealthTourismSeoRoute: React.FC<{ topic?: keyof typeof EN_SERVICE; onOpenConsultation: () => void }> = ({ topic = 'seo', onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return isEn
    ? <ServicePageWrapper serviceIdProp={EN_SERVICE[topic]} onOpenConsultation={onOpenConsultation} />
    : <HealthTourismSeoPage key={topic} topic={topic} onOpenConsultation={onOpenConsultation} />;
};

// Branch Wrapper
const BranchPageWrapper: React.FC<{ slug?: string; onOpenConsultation: () => void }> = ({ slug: propSlug, onOpenConsultation }) => {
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

// Market Wrapper
const MarketPageWrapper: React.FC<{ slug?: string; onOpenConsultation: () => void }> = ({ slug: propSlug, onOpenConsultation }) => {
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
const CityPageWrapper: React.FC<{ slug?: string; onOpenConsultation: () => void }> = ({ slug: propSlug, onOpenConsultation }) => {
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

// Doctor Branding Wrapper
// Hekim hizmet sayfaları: [Türkçe, İngilizce]
const DOCTOR_SERVICE_PAGES = [
  [DOCTOR_SEO_TR, DOCTOR_SEO_EN],
  [DOCTOR_LINKEDIN_TR, DOCTOR_LINKEDIN_EN],
  [DOCTOR_PR_TR, DOCTOR_PR_EN],
  [DOCTOR_VIDEO_TR, DOCTOR_VIDEO_EN],
  [DOCTOR_REGULATION_TR, DOCTOR_REGULATION_EN],
  [DOCTOR_PENALTY_TR, DOCTOR_PENALTY_EN],
];

const DoctorServiceRoute: React.FC<{ tr: unknown; en: unknown; onOpenConsultation: () => void }> = ({ tr, en, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return <HealthTourismSeoPage guide={isEn ? en : tr} onOpenConsultation={onOpenConsultation} />;
};

const DoctorBrandingPageWrapper: React.FC<{ onOpenConsultation: () => void }> = ({ onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return <HealthTourismSeoPage guide={isEn ? DOCTOR_BRAND_EN : DOCTOR_BRAND_TR} onOpenConsultation={onOpenConsultation} />;
};

// SEO Article Page Wrapper
const SeoArticlePageWrapper: React.FC<{ article: SeoArticleItem; onOpenConsultation: () => void }> = ({ article, onOpenConsultation }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id]);

  return <SeoArticlePage article={article} onOpenConsultation={onOpenConsultation} />;
};

// Home Page Component
const HomePage: React.FC<{
  onSelectService: (serviceId: string) => void;
  onNavigateDoctorBranding: () => void;
  onOpenConsultation: () => void;
  scrollToSection: (id: string) => void;
}> = ({ onSelectService, onNavigateDoctorBranding, onOpenConsultation, scrollToSection }) => {
  const { isEn } = useLanguage();
  return (
    <>
      <SEOHead
        title={isEn
          ? "Health Tourism Advertising Agency | International Patient Growth – Overseas Marketing"
          : "Sağlık Turizmi Reklam Ajansı | Overseas Marketing"}
        description={isEn
          ? "We build target country research, multilingual advertising and content, landing pages, CRM, and conversion tracking into a single unified plan for authorized clinics and hospitals."
          : "Sağlık turizmi kuruluşları için dijital reklam, SEO, GEO, marka yönetimi, CRM ve satış sistemleri. Overseas Marketing ile büyüme ihtiyaçlarınızı değerlendirin."}
        canonicalUrl="https://www.overseas.marketing/"
      />
      <JsonLdSchema type="home" faqs={isEn ? undefined : homeFaq.items.map(({ q, a }) => ({ q, a }))} />

      {/* Redesign V2 (glass). English keeps the previous homepage until its copy is ready. */}
      {!isEn ? <GlassHome onOpenConsultation={onOpenConsultation} /> : <>
      <Hero
        onOpenConsultation={onOpenConsultation}
        onExploreServices={() => scrollToSection('kimler-icin')}
      />

      <PartnerLogos />

      {/* Master 8-Section Strategic Agency Decision Framework */}
      <AgencyDecisionFramework
        onOpenConsultation={onOpenConsultation}
        onSelectService={onSelectService}
      />

      <ServicesSection
        onSelectService={onSelectService}
        onOpenConsultation={onOpenConsultation}
      />

      <AiVisibilitySection />

      <DoctorBrandingSection
        onNavigateDoctorBranding={onNavigateDoctorBranding}
        onOpenConsultation={onOpenConsultation}
      />

      <GrowthWorkflow onOpenConsultation={onOpenConsultation} />

      <ReferencesLogos />

      <SpecialtiesSection onOpenConsultation={onOpenConsultation} />

      <AboutSection onOpenConsultation={onOpenConsultation} />

      {/* Yeni Makaleler & 2026 Mevzuat Slider */}
      <NewArticlesSlider />

      <BlogSection onOpenConsultation={onOpenConsultation} />

      <ContactSection />
      </>}
    </>
  );
};

interface AppProps {
  InitialAuthorProfile?: typeof import('./components/AuthorProfilePage').AuthorProfilePage;
}

export const App: React.FC<AppProps> = ({ InitialAuthorProfile }) => {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const AuthorProfilePage = InitialAuthorProfile ?? LazyAuthorProfilePage;

  const handleNavigateHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateService = (serviceId: string) => {
    navigate(getServicePath(serviceId));
  };

  const handleNavigateDoctorBranding = () => {
    navigate('/doktor-marka-yonetimi');
  };

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isStandaloneLanding = location.pathname === '/b2b-linkedin-outreach';

  return (
    <div className={`min-h-screen flex flex-col selection:bg-[#0A66C2] selection:text-white ${isStandaloneLanding ? 'bg-[#0E1726] text-slate-100' : 'bg-[#F8FAFC] text-[#222222]'}`}>
      {!isStandaloneLanding && (
        <Navbar
          onNavigateHome={handleNavigateHome}
          onNavigateService={handleNavigateService}
          onNavigateAbout={() => scrollToSection('hakkimizda')}
          onNavigateBlog={() => scrollToSection('rehber')}
          onNavigateCases={() => scrollToSection('referanslar')}
          onNavigateContact={() => scrollToSection('iletisim')}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />
      )}

      <main className="flex-grow">
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onSelectService={handleNavigateService}
                  onNavigateDoctorBranding={handleNavigateDoctorBranding}
                  onOpenConsultation={() => setIsConsultationModalOpen(true)}
                  scrollToSection={scrollToSection}
                />
              }
            />
            <Route path="/hizmetler" element={<ServicesDirectoryPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/hizmetler/crm-otomasyon" element={<ServicesDirectoryPage familyId="technology" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/hizmetler/icerik-marka-yonetimi" element={<ServicesDirectoryPage familyId="content" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/hizmetler/geo-generative-engine-optimization" element={<HealthTourismSeoRoute topic="geoAgency" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route
              path="/hizmetler/:serviceId"
              element={
                <ServicePageWrapper onOpenConsultation={() => setIsConsultationModalOpen(true)} />
              }
            />
            <Route
              path="/doktor-marka-yonetimi"
              element={
                <DoctorBrandingPageWrapper onOpenConsultation={() => setIsConsultationModalOpen(true)} />
              }
            />
            {/* Dedicated Doctor Advertising Agency Master Page */}
            <Route
              path="/doktor-reklam-ajansi"
              element={
                <DoctorAdvertisingAgencyPage />
              }
            />
            <Route
              path="/doktor-reklam-ajansi/"
              element={
                <DoctorAdvertisingAgencyPage />
              }
            />

            {/* Institutional, Trust & Conversion Hubs */}
            <Route path="/hakkimizda" element={<AboutPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/yayin-ilkeleri" element={<EditorialPolicyPage />} />
            <Route path="/ekip" element={<TeamPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/ekibimiz" element={<TeamPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/ekip/kaan-karakas" element={<AuthorProfilePage language="tr" />} />
            <Route path="/en/kaan-karakas" element={<AuthorProfilePage language="en" />} />
            <Route path="/yazarlar/kaan-karakas" element={<AuthorProfilePage language="tr" />} />
            <Route path="/referanslar" element={<ReferencesPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/basari-hikayeleri" element={<CaseStudiesPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/teklif-al" element={<GetQuotePage />} />
            <Route path="/metodoloji" element={<MethodologyPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/sektorler" element={<SectorsPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/ulkeler" element={<MarketsPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/blog" element={<BlogIndexPage />} />
            <Route path="/kaynaklar" element={<BlogIndexPage />} />
            <Route path="/yazarlar" element={<AuthorsPage />} />
            <Route path="/sozluk" element={<DictionaryPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/bilgi-merkezi/sozluk" element={<DictionaryPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/kvkk" element={<LegalPage />} />
            <Route path="/gizlilik-politikasi" element={<LegalPage />} />
            <Route path="/cerez-politikasi" element={<LegalPage />} />
            <Route path="/aydinlatma-metni" element={<LegalPage />} />

            {/* Direct Service Pillar Routes */}
            <Route path="/saglik-turizmi-reklam-ajansi" element={<Navigate to="/" replace />} />
            <Route path="/saglik-turizmi/seo-geo-stratejisi" element={<Navigate to="/blog/geo-ile-seo-arasindaki-fark" replace />} />
            <Route path="/almanya-saglik-turizmi" element={<Navigate to="/blog/almanyadan-turkiyeye-hasta-nasil-getirilir" replace />} />
            <Route path="/saglik-turizmi-reklam" element={<Navigate to="/saglik-turizmi-reklami-nasil-verilir" replace />} />
            <Route path="/saglik-turizmi-dijital-pazarlama" element={<HealthTourismSeoRoute topic="digital" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/uluslararasi-hasta-kazanimi" element={<ServicePageWrapper serviceIdProp="uluslararasi-hasta-kazanimi" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-reklam-ajansi" element={<HealthTourismSeoRoute topic="ad" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-seo" element={<HealthTourismSeoRoute onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-geo" element={<HealthTourismSeoRoute topic="geo" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-yapay-zeka-gorunurluk-testi" element={<HealthcareGeoLandingPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-google-ads" element={<ServicePageWrapper serviceIdProp="saglik-turizmi-google-ads" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-meta-ads" element={<ServicePageWrapper serviceIdProp="saglik-turizmi-meta-reklamlari" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-meta-reklamlari" element={<ServicePageWrapper serviceIdProp="saglik-turizmi-meta-reklamlari" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-performans-pazarlama" element={<ServicePageWrapper serviceIdProp="performans-pazarlama" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-web-tasarim" element={<ServicePageWrapper serviceIdProp="web-sitesi-landing-page" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-landing-page" element={<ServicePageWrapper serviceIdProp="saglik-turizmi-landing-page" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-crm" element={<ServicePageWrapper serviceIdProp="saglik-turizmi-crm-yazilimi" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-otomasyon" element={<ServicePageWrapper serviceIdProp="yapay-zeka-otomasyon" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizminde-yapay-zeka" element={<ServicePageWrapper serviceIdProp="yapay-zeka-otomasyon" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-sosyal-medya-yonetimi" element={<ServicePageWrapper serviceIdProp="sosyal-medya-yonetimi" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-icerik-pazarlamasi" element={<ServicePageWrapper serviceIdProp="icerik-produksiyon" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />

            {/* Branch Routes */}
            {/* Kendi metni olan sayfalar; İngilizce sürümleri yok, her iki dilde Türkçe metin gösterilir. */}
            <Route path="/hastane-reklam-ajansi" element={<HealthTourismSeoPage topic="hospital" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/blog/uluslararasi-hasta-departmani-nasil-kurulur" element={<PatientUnitGuideRoute onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-ajansi" element={<HealthTourismSeoPage topic="guide" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-reklami-nasil-verilir" element={<HealthTourismSeoPage topic="adGuide" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/klinik-reklam-ajansi" element={<HealthTourismSeoPage topic="clinic" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            {MASTER_BRANCHES.filter((b) => b.slug !== 'klinik-reklam-ajansi' && b.slug !== 'hastane-reklam-ajansi').map((b) => (
              <Route
                key={b.slug}
                path={`/${b.slug}`}
                element={<BranchPageWrapper slug={b.slug} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* Market Routes */}
            {MASTER_MARKETS.map((m) => (
              <Route
                key={m.slug}
                path={`/${m.slug}`}
                element={<MarketPageWrapper slug={m.slug} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* City Routes */}
            {MASTER_CITIES.map((c) => (
              <Route
                key={c.slug}
                path={`/${c.slug}`}
                element={<CityPageWrapper slug={c.slug} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {HEALTH_TOURISM_GUIDES.map((guide) => (
              <Route key={guide.path} path={guide.path} element={<HealthTourismGuideRoute guide={guide} onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            ))}

            {/* SEO Content Master Architecture Routes (BOFU/MOFU) */}
            {SEO_ARTICLES.filter((art) => !['/saglik-turizmi-ajansi', '/blog/uluslararasi-hasta-departmani-nasil-kurulur', ...HEALTH_TOURISM_GUIDE_PATHS].includes(art.url)).map((art) => (
              <Route
                key={art.id}
                path={art.url}
                element={<SeoArticlePageWrapper article={art} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* Doctor Advertising Hub & Spoke Guides */}
            {DOCTOR_SERVICE_PAGES.map(([tr, en]) => (
              <Route key={tr.path} path={tr.path} element={<DoctorServiceRoute tr={tr} en={en} onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            ))}
            {DOCTOR_ARTICLES.filter((art) => !['/saglik-turizmi-reklami-nasil-verilir', ...DOCTOR_SERVICE_PAGES.map(([tr]) => tr.path)].includes(art.url)).map((art) => (
              <Route
                key={art.id}
                path={art.url}
                element={<SeoArticlePageWrapper article={art} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* B2B LinkedIn Outreach Standalone Campaign Landing Page */}
            <Route
              path="/b2b-linkedin-outreach"
              element={<B2BOutreachLandingPage />}
            />

            {/* Fallback 404 */}
            <Route
              path="*"
              element={
                <NotFoundPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />
              }
            />
          </Routes>
        </Suspense>
      </main>

      {!isStandaloneLanding && (
        <>
          <Footer
            onSelectService={handleNavigateService}
            onNavigateDoctorBranding={handleNavigateDoctorBranding}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
          />

          <ConsultationModal
            isOpen={isConsultationModalOpen}
            onClose={() => setIsConsultationModalOpen(false)}
          />

          <WhatsAppFloatingButton />
        </>
      )}
    </div>
  );
};

export default App;
