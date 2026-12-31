import React, { useState, useEffect, useLayoutEffect, Suspense, lazy, use } from 'react';
import { Navigate, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { SEOHead } from './components/SEOHead';
import { JsonLdSchema } from './components/JsonLdSchema';
import places from 'virtual:place-slugs';
import { useLanguage } from './context/LanguageContext';
import { ContentPage } from './components/ContentPage';
import { getServicePath } from './routes/servicePath';

// Ana sayfa: Türkçe ve İngilizce sürüm ayrı dosyalarda; ziyaretçi yalnız kendi dilini indirir.
const GlassHome = lazy(() => import('./components/home/GlassHome').then(m => ({ default: m.GlassHome })));
const EnglishHome = lazy(() => import('./components/home/EnglishHome').then(m => ({ default: m.EnglishHome })));

// Dynamic Code Splitting for Subpages (Improves Core Web Vitals & Bundle Size)
const ServicePageWrapper = lazy(() => import('./routes/ServiceRoute').then(m => ({ default: m.ServicePageWrapper })));
const BranchPageWrapper = lazy(() => import('./routes/BranchRoute').then(m => ({ default: m.BranchPageWrapper })));
const MarketPageWrapper = lazy(() => import('./routes/PlaceRoutes').then(m => ({ default: m.MarketPageWrapper })));
const CityPageWrapper = lazy(() => import('./routes/PlaceRoutes').then(m => ({ default: m.CityPageWrapper })));
const ConsultationModal = lazy(() => import('./components/ConsultationModal').then(m => ({ default: m.ConsultationModal })));
const DoctorAdvertisingAgencyPage = lazy(() => import('./components/DoctorAdvertisingAgencyPage').then(m => ({ default: m.DoctorAdvertisingAgencyPage })));
const B2BOutreachLandingPage = lazy(() => import('./components/B2BOutreachLandingPage').then(m => ({ default: m.B2BOutreachLandingPage })));
const AgencyPagesEn = lazy(() => import('./components/AgencyPagesEn').then(m => ({ default: m.AgencyPagesEn })));
const HealthTourismSeoPage = lazy(() => import('./components/HealthTourismSeoPage').then(m => ({ default: m.HealthTourismSeoPage })));
const UkPage = lazy(() => import('./components/UkPage').then(m => ({ default: m.UkPage })));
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
// İlk açılışta gösterge yerine statik HTML ekranda kalsın: ilk çizim tamamlanana kadar bu bileşen bekler.
let firstPaintDone = false;
const waitForPage = new Promise<never>(() => {});

const PageLoadingFallback = () => {
  if (!firstPaintDone && typeof window !== 'undefined') use(waitForPage);
  return (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#F8FAFC]">
    <div className="w-8 h-8 border-3 border-[#446CB5] border-t-transparent rounded-full animate-spin" />
  </div>
  );
};

// Türkçe sayfaların kendi içeriği vardır; İngilizce sürüm yazılana kadar İngilizce ziyaretçi ilgili genel hizmeti görür.
const EN_SERVICE = { geo: 'geo-generative-engine-optimization', geoAgency: 'geo-generative-engine-optimization', digital: 'saglik-turizmi-dijital-pazarlama' };
const PatientUnitGuideRoute: React.FC<{ onOpenConsultation: () => void }> = ({ onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return <HealthTourismSeoPage topic={isEn ? 'patientUnitEn' : 'patientUnit'} onOpenConsultation={onOpenConsultation} />;
};

const AgencyPageRoute: React.FC<{ topic: 'seo' | 'ad' | 'clinic' | 'hospital' | 'guide'; onOpenConsultation: () => void }> = ({ topic, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  const Page = isEn ? AgencyPagesEn : HealthTourismSeoPage;
  return <Page key={topic} topic={topic} onOpenConsultation={onOpenConsultation} />;
};

const HealthTourismSeoRoute: React.FC<{ topic: keyof typeof EN_SERVICE; onOpenConsultation: () => void }> = ({ topic, onOpenConsultation }) => {
  const { isEn } = useLanguage();
  return isEn
    ? <ServicePageWrapper serviceIdProp={EN_SERVICE[topic]} onOpenConsultation={onOpenConsultation} />
    : <HealthTourismSeoPage key={topic} topic={topic} onOpenConsultation={onOpenConsultation} />;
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
      {/* Türkçe sayfanın schema'sı, soruları da içerdiği için GlassHome içindedir. */}
      {isEn && <JsonLdSchema type="home" />}

      {/* Redesign V2 (glass). English keeps the previous homepage until its copy is ready. */}
      {!isEn ? <GlassHome onOpenConsultation={onOpenConsultation} /> : <EnglishHome
        onSelectService={onSelectService}
        onNavigateDoctorBranding={onNavigateDoctorBranding}
        onOpenConsultation={onOpenConsultation}
        scrollToSection={scrollToSection}
      />}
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
  const [modalRequested, setModalRequested] = useState(false);
  useEffect(() => { firstPaintDone = true; }, []);
  useEffect(() => { if (isConsultationModalOpen) setModalRequested(true); }, [isConsultationModalOpen]);
  const AuthorProfilePage = InitialAuthorProfile ?? LazyAuthorProfilePage;
  // 'default': ziyaretçinin siteyi açtığı sayfa. Sonraki sayfalarda ertelenmiş yerleşim kapanır (index.css).
  useLayoutEffect(() => { if (location.key !== 'default') delete document.documentElement.dataset.firstView; }, [location.key]);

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
            <Route path="/en/:slug" element={<UkPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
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
            <Route path="/saglik-turizmi-yonetmeligi" element={<Navigate to="/uluslararasi-saglik-turizmi-yonetmeligi" replace />} />
            <Route path="/saglik-turizmi/google-ads" element={<Navigate to="/blog/saglik-turizmi-icin-google-ads-nasil-yapilir" replace />} />
            <Route path="/saglik-turizmi-isletmeciligi/nedir" element={<Navigate to="/saglik-turizmi-isletmeciligi" replace />} />
            <Route path="/saglik-turizmi-isletmeciligi/ne-is-yapar" element={<Navigate to="/saglik-turizmi-isletmeciligi" replace />} />
            <Route path="/saglik-turizmi/baslangic-rehberi" element={<Navigate to="/saglik-turizmi/nasil-yapilir" replace />} />
            <Route path="/saglik-turizmi/a-dan-zye-rehber" element={<Navigate to="/saglik-turizmi/nasil-yapilir" replace />} />
            <Route path="/saglik-turizmi/dis-hekimligi" element={<Navigate to="/saglik-turizmi/dental" replace />} />
            <Route path="/antalya-saglik-turizmi-fuari" element={<Navigate to="/saglik-turizmi-fuari" replace />} />
            <Route path="/bursa-saglik-turizmi-dernegi" element={<Navigate to="/bursa-saglik-turizmi" replace />} />
            <Route path="/almanya-saglik-turizmi" element={<Navigate to="/blog/almanyadan-turkiyeye-hasta-nasil-getirilir" replace />} />
            <Route path="/saglik-turizmi-reklam" element={<Navigate to="/saglik-turizmi-reklami-nasil-verilir" replace />} />
            <Route path="/saglik-turizmi-dijital-pazarlama" element={<HealthTourismSeoRoute topic="digital" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/uluslararasi-hasta-kazanimi" element={<ServicePageWrapper serviceIdProp="uluslararasi-hasta-kazanimi" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-reklam-ajansi" element={<AgencyPageRoute topic="ad" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-seo" element={<AgencyPageRoute topic="seo" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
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
            <Route path="/hastane-reklam-ajansi" element={<AgencyPageRoute topic="hospital" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/blog/uluslararasi-hasta-departmani-nasil-kurulur" element={<PatientUnitGuideRoute onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/saglik-turizmi-ajansi" element={<AgencyPageRoute topic="guide" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            <Route path="/klinik-reklam-ajansi" element={<AgencyPageRoute topic="clinic" onOpenConsultation={() => setIsConsultationModalOpen(true)} />} />
            {places.branches.filter((slug) => slug !== 'klinik-reklam-ajansi' && slug !== 'hastane-reklam-ajansi').map((slug) => (
              <Route
                key={slug}
                path={`/${slug}`}
                element={<BranchPageWrapper slug={slug} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* Market Routes */}
            {places.markets.map((slug) => (
              <Route
                key={slug}
                path={`/${slug}`}
                element={<MarketPageWrapper slug={slug} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* City Routes */}
            {places.cities.map((slug) => (
              <Route
                key={slug}
                path={`/${slug}`}
                element={<CityPageWrapper slug={slug} onOpenConsultation={() => setIsConsultationModalOpen(true)} />}
              />
            ))}

            {/* B2B LinkedIn Outreach Standalone Campaign Landing Page */}
            <Route
              path="/b2b-linkedin-outreach"
              element={<B2BOutreachLandingPage />}
            />

            {/* Rehberler, makaleler ve hekim sayfaları; adres tanınmazsa 404 */}
            <Route
              path="*"
              element={
                <ContentPage onOpenConsultation={() => setIsConsultationModalOpen(true)} />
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

          {/* Pencere ilk açılışta iner, sonra ekranda kalır; form içeriği kaybolmaz. */}
          {modalRequested && (
            <Suspense fallback={null}>
              <ConsultationModal
                isOpen={isConsultationModalOpen}
                onClose={() => setIsConsultationModalOpen(false)}
              />
            </Suspense>
          )}

          <WhatsAppFloatingButton />
        </>
      )}
    </div>
  );
};

export default App;
