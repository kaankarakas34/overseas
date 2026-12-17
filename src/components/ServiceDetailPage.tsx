import geoEvidence from '../data/geoEvidence.json';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  Globe2, 
  TrendingUp, 
  Send,
  Lock,
  Layers,
  FileText,
  Calendar,
  Search,
  Check,
  Building2,
  ArrowUpRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MASTER_SERVICES, ServiceItem } from '../data/masterPlanData';
import { MASTER_SERVICES_EN } from '../i18n/masterPlanData.en';
import { SERVICE_RELATIONS } from '../data/serviceRelations';
import { useLanguage } from '../context/LanguageContext';

interface ServiceDetailPageProps {
  serviceId: string;
  onBackToHome: () => void;
  onSelectService: (serviceId: string) => void;
  onOpenConsultation: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  serviceId,
  onBackToHome,
  onSelectService,
  onOpenConsultation
}) => {
  const { isEn } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [faqCategory, setFaqCategory] = useState<string>('Tümü');
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    clinicName: '',
    email: '',
    phone: '',
    message: '',
    kvkk: false
  });

  const geoCase = isEn ? geoEvidence.en : geoEvidence.tr;
  const servicesList = isEn ? MASTER_SERVICES_EN : MASTER_SERVICES;
  const service: ServiceItem | undefined = servicesList.find(s => s.id === serviceId) || servicesList[0];
  const relations = SERVICE_RELATIONS[service.id];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpenFaqIndex(0);
    setFaqCategory('Tümü');
    setFaqSearchQuery('');
    setFormSubmitted(false);
  }, [serviceId]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          clinicName: formData.clinicName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          serviceInterest: service.title,
          formType: `Hizmet Özel Teklif Formu: ${service.title}`
        })
      });
    } catch (err) {
      console.warn('Form email call background:', err);
    } finally {
      setFormLoading(false);
      setFormSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  // Find next service for bottom navigation
  const currentIndex = servicesList.findIndex(s => s.id === service.id);
  const nextService = servicesList[(currentIndex + 1) % servicesList.length];

  // Group FAQ categories for performance marketing page
  const faqCategories = isEn ? [
    'All',
    'General',
    'Google Ads',
    'Meta Ads',
    'Yandex Ads',
    'LinkedIn Ads',
    'TikTok Ads',
    'Conversion & Process'
  ] : [
    'Tümü',
    'Genel',
    'Google Ads',
    'Meta Ads',
    'Yandex Ads',
    'LinkedIn Ads',
    'TikTok Ads',
    'Dönüşüm & Süreç'
  ];

  const getFaqGroup = (q: string): string => {
    const qLower = q.toLowerCase();
    if (qLower.includes('google ads') || qLower.includes('google\'da') || qLower.includes('google')) return 'Google Ads';
    if (qLower.includes('meta') || qLower.includes('facebook') || qLower.includes('instagram')) return 'Meta Ads';
    if (qLower.includes('yandex')) return 'Yandex Ads';
    if (qLower.includes('linkedin')) return 'LinkedIn Ads';
    if (qLower.includes('tiktok')) return 'TikTok Ads';
    if (qLower.includes('dönüşüm') || qLower.includes('landing page') || qLower.includes('lead') || qLower.includes('çevirmene') || qLower.includes('başarıyı') || qLower.includes('conversion') || qLower.includes('process')) {
      return isEn ? 'Conversion & Process' : 'Dönüşüm & Süreç';
    }
    return isEn ? 'General' : 'Genel';
  };

  const filteredFaqs = service.faq.filter(item => {
    const group = getFaqGroup(item.q);
    const matchesCat = (faqCategory === 'Tümü' || faqCategory === 'All') || group === faqCategory;
    const matchesSearch = item.q.toLowerCase().includes(faqSearchQuery.toLowerCase()) || 
                          item.a.toLowerCase().includes(faqSearchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Dynamic CTA label based on service type as recommended by SEO audit
  const getServiceCtaLabel = () => {
    if (service.id === 'uluslararasi-seo-hizmeti') {
      return isEn ? 'Analyze Your Healthcare SEO Potential' : 'SEO Potansiyelinizi Analiz Edelim';
    }
    if (service.id === 'saglik-turizmi-crm-yazilimi') {
      return isEn ? 'Request CRM Demo & Strategy' : 'CRM Demo ve Süreç Planı İsteyin';
    }
    if (service.id === 'geo-generative-engine-optimization') {
      return isEn ? 'Request AI Visibility Audit' : 'Yapay Zekâ Görünürlük Analizi İsteyin';
    }
    if (service.id === 'web-sitesi-landing-page') {
      return isEn ? 'Request Landing Page Audit' : 'Landing Page Analizi Talep Edin';
    }
    if (service.id === 'performans-pazarlama') {
      return isEn ? 'Request Media Plan for Your Market & Branch' : 'Ülke ve Branşınıza Göre Medya Planı İsteyin';
    }
    return isEn ? 'Plan Your Growth Strategy' : 'Büyüme & Reklam Stratejinizi Planlayalım';
  };

  return (
    <div className="pt-28 pb-20 bg-[#F8FAFC] text-[#222222] min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Breadcrumb & Back button */}
        <div className="flex items-center justify-between border-b border-[#DDE2E8] pb-4">
          <nav className="flex items-center gap-2 text-xs font-semibold text-[#595F69] flex-wrap">
            <Link 
              to="/"
              className="hover:text-[#446CB5] transition-colors"
            >
              {isEn ? 'Home' : 'Ana Sayfa'}
            </Link>
            <span>/</span>
            <Link 
              to="/hizmetler"
              className="hover:text-[#446CB5] transition-colors"
            >
              {isEn ? 'Services' : 'Hizmetler'}
            </Link>
            {relations?.parentHub && (
              <>
                <span>/</span>
                <Link 
                  to={relations.parentHub.url}
                  className="hover:text-[#446CB5] transition-colors font-medium"
                >
                  {isEn ? relations.parentHub.titleEn : relations.parentHub.title}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#446CB5] font-bold">{service.title}</span>
          </nav>

          <Link
            to="/hizmetler"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#DDE2E8] text-xs font-semibold text-[#222222] hover:bg-[#EEF3FB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#446CB5]" />
            <span>{isEn ? 'All Services' : 'Tüm Hizmetler'}</span>
          </Link>
        </div>

        {/* Parent Hub Context Banner (For Child/Sub-services) */}
        {relations?.parentHub && (
          <div className="p-5 rounded-2xl bg-[#EEF3FB] border border-[#446CB5]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#446CB5]/15 text-[#446CB5] text-[11px] font-bold uppercase tracking-wider mb-1.5">
                <Layers className="w-3 h-3" />
                <span>{isEn ? 'Parent Service Family' : 'Üst Hizmet Ailesi'}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#16202E] leading-relaxed">
                {isEn 
                  ? <>This capability operates within the <strong>{relations.parentHub.titleEn}</strong> framework. {relations.parentHub.descEn}</>
                  : <>Bu uzmanlık çözümü, <strong>{relations.parentHub.title}</strong> ailesinin entegre bir bileşenidir. {relations.parentHub.desc}</>}
              </p>
            </div>
            <Link
              to={relations.parentHub.url}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#446CB5]/30 text-xs font-bold text-[#446CB5] hover:bg-[#446CB5] hover:text-white transition-all shrink-0 shadow-xs"
            >
              <span>{isEn ? 'View Family Hub' : 'Ana Aileyi İncele'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* 1. Service Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF3FB] border border-[#446CB5]/20 text-xs font-bold text-[#446CB5]">
              <span className="w-2 h-2 rounded-full bg-[#446CB5]"></span>
              <span>{service.category} {isEn ? 'Solution' : 'Hizmeti'}</span>
              <span className="text-[#DDE2E8]">|</span>
              <span className="text-[#595F69] font-medium">{isEn ? 'Enterprise Growth Model' : 'Kurumsal Büyüme Mimarisi'}</span>
            </div>

            <h1 className="font-['Inter_Tight'] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#222222] tracking-tight leading-[1.15]">
              {service.h1}
            </h1>

            <p className="text-base sm:text-lg text-[#595F69] leading-relaxed">
              {service.fullDesc}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#446CB5] hover:bg-[#35558F] text-white text-sm font-semibold shadow-lg shadow-[#446CB5]/25 transition-all cursor-pointer"
              >
                <span>{getServiceCtaLabel()}</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <a
                href="tel:05363197697"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#DDE2E8] hover:bg-[#EEF3FB] text-xs font-bold text-[#222222] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#446CB5]" />
                <span>+90 536 319 76 97</span>
              </a>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#DDE2E8] shadow-xl p-6 sm:p-8 space-y-6">
              
              <div className="border-b border-[#DDE2E8] pb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#446CB5]">
                  {isEn ? 'Core Highlights & Standards' : 'Öne Çıkan Standartlar'}
                </div>
                <div className="font-['Inter_Tight'] text-lg font-bold text-[#222222] mt-1">
                  {service.title} {isEn ? 'Capabilities' : 'Yetkinlikleri'}
                </div>
              </div>

              <div className="space-y-3">
                {service.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#222222]">
                    <CheckCircle2 className="w-4 h-4 text-[#446CB5] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              {service.subChannels && (
                <div className="pt-3 border-t border-[#DDE2E8] space-y-2">
                  <div className="text-[11px] font-bold uppercase text-[#595F69]">
                    {isEn ? 'Managed Channels & Platforms:' : 'Yönetilen Platformlar:'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {service.subChannels.map(ch => (
                      <span key={ch} className="px-3 py-1 rounded-lg bg-[#EEF3FB] text-[#446CB5] font-semibold text-xs">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {service.id === 'geo-generative-engine-optimization' && (
          <section id="geo-kanit" className="space-y-4 rounded-2xl border border-[#DDE2E8] bg-white p-6 sm:p-10">
            <h2 className="text-2xl font-bold">{geoCase.heading}</h2>
            <p>{geoCase.sample}</p><p>{geoCase.result}</p><p>{geoCase.limit}</p>
            <ul className="list-disc pl-6">
              <li><Link className="underline" to="/blog/saglik-turizmi-reklam-mevzuati-2026">{geoCase.examples[0]}</Link></li>
              <li><Link className="underline" to="/saglik-turizmi/nedir">{geoCase.examples[1]}</Link></li>
            </ul>
            <h3 className="text-xl font-bold">{geoCase.method}</h3><p>{geoCase.steps}</p>
            <ul className="list-disc pl-6">{geoCase.questions.map(question => <li key={question}>{question}</li>)}</ul>
            <Link className="underline" to={isEn ? '/teklif-al?lang=en' : '/teklif-al'}>{geoCase.cta}</Link>
          </section>
        )}

        {/* 2. Structured Sub-Headings (Specific layout for Sağlık Turizmi Reklam Yönetimi) */}
        {serviceId === 'performans-pazarlama' ? (
          <div className="space-y-20 pt-10 text-left">
            
            {/* H2 #1: Reklama başlamadan yetki ve hedef ülke kontrolü */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold uppercase border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Ön Denetim & Yasal Altyapı</span>
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Reklama başlamadan yetki ve hedef ülke kontrolü
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Sağlık turizmi reklamcılığı genel e-ticaret veya kurumsal pazarlamadan kökten farklıdır. Yayına başlamadan önce ilk adımımız; kliniğin T.C. Sağlık Bakanlığı onaylı <strong>Uluslararası Sağlık Turizmi Yetki Belgesi</strong> durumunu, HealthTürkiye entegrasyonunu ve hedef ülkenin (İngiltere ASA, Almanya HWG gibi) yerel tanıtım yasalarını denetlemektir.
                </p>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Yetkisiz aracılık iddialarından, yanıltıcı tedavi garantilerinden ve mecra cezalarından korunmak için her kampanya kreatifini, metnini ve açılış sayfasını yasal çerçeveye göre ön kontrolden geçiririz. Mutlak uyum garantisi yerine, her adımda doğrulanabilir yasal süreçler işletiriz.
                </p>
              </div>
              <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/hero_health_tech.jpg" 
                  alt="Sağlık Turizmi Reklam Yetki ve Mevzuat Kontrolü" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* H2 #2: Google Ads arama niyeti */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Arama Ağı & Ticari Niyet
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Google Ads arama niyeti
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Google'da sağlık aramaları yapan kullanıcıların niyetleri farklıdır. "What is a dental implant?" genel bilgi arayan bir kullanıcıyken, "All on 4 dental implants Turkey price London" doğrudan seyahat ve tedavi bütçesini planlayan yüksek ticari niyetli bir hasta adayıdır.
                </p>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Bütçenizi genel aramalarda eritmemek için negatif anahtar kelime mimarisi kurar, hedef ülkenin yerel şehir bazlı sorgularını (Manchester, Frankfurt, Riyad vb.) filtreler ve doğrudan karar verme aşamasındaki yabancı hastaları hedefleriz.
                </p>
              </div>
              <div className="lg:col-span-5 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_ai_dashboard.jpg" 
                  alt="Google Ads Sağlık Turizmi Arama Niyeti" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* H2 #3: Meta'da kreatif ve hedefleme */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Instagram & Facebook Kampanyaları
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Meta'da kreatif ve hedefleme
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Instagram ve Facebook reklamlarında yabancı hastanın ilk baktığı şey fiyattan önce cerrahın uzmanlığı ve kliniğin hijyen standartlarıdır. Sahte önce/sonra görselleri yerine; hekimin hasta hikâyesini anlattığı röportajlar, ameliyathane teknolojisi ve otel-transfer konforunu belgeleyen yüksek çözünürlüklü video kreatifler üretiriz.
                </p>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Meta'nın sağlık ve kişisel veriler konusundaki katı reklam politikalarına tam uyum sağlayarak, hesap kapanma risklerini ortadan kaldıran onaylı reklam formatları (Instant Form, WhatsApp Click-to-Chat, Landing Page yönlendirmesi) kurgularız.
                </p>
              </div>
              <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/aesthetic_case_visual.jpg" 
                  alt="Meta Sağlık Turizmi Video Kreatifleri" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* H2 #4: Branşa göre landing page & Kampanya Tasarım Matrisi */}
            <div className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Dönüşüm Mimarisi
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Branşa göre landing page
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Reklamdan gelen yabancı hastayı kliniğin genel ana sayfasına yönlendirmek bütçe israfıdır. Diş hastası NHS fiyat kıyaslamasını görmek isterken, saç ekimi hastası greft planlamasını, obezite hastası ise cerrahın tecrübesini ve ameliyat sonrası takip garantisini arar. Her branşa ve hedef ülkeye özel 3 saniyenin altında açılan açılış sayfaları tasarlarız.
                </p>
              </div>

              {/* Kampanya Tasarım Matrisi Tablosu */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#446CB5]">
                    Örnek Kampanya Tasarım Matrisi (Ülke & Branş Bazlı)
                  </span>
                  <span className="text-[11px] text-[#595F69]">
                    *Tasarım örneğidir; her klinik için sıfırdan modellenir
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#DDE2E8] shadow-xs">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#16202E] text-white">
                        <th className="py-3.5 px-4 font-semibold">Pazar & Branş</th>
                        <th className="py-3.5 px-4 font-semibold">Hasta Araştırma Sorusu</th>
                        <th className="py-3.5 px-4 font-semibold">Gereken Dil & Nüans</th>
                        <th className="py-3.5 px-4 font-semibold">Açılış Sayfası Güven Kanıtı</th>
                        <th className="py-3.5 px-4 font-semibold">Ölçüm Olayı (Conversion)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDE2E8]">
                      <tr className="bg-white">
                        <td className="py-3.5 px-4 font-bold text-[#16202E]">
                          İngiltere – Diş (All-on-4 / İmplant)
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          "Why is dental treatment cheaper in Turkey?", "Straumann guarantee UK"
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          İngiliz İngilizcesi, GBP (£) şeffaf fiyat bandı, NHS bekleme süresi vurgusu
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          Uluslararası garanti sertifikası, GDC denkliği, Londra havalimanı transfer planı
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#446CB5]">
                          Röntgen / Form Gönderimi & WhatsApp Başlatma
                        </td>
                      </tr>
                      <tr className="bg-[#F8FAFC]">
                        <td className="py-3.5 px-4 font-bold text-[#16202E]">
                          Almanya – Saç Ekimi (Sapphire FUE)
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          "Haartransplantation Türkei Erfahrungen", "Arztanwesenheit OP"
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          Akıcı Almanca, Euro (€), ameliyatta hekimin bizzat bulunma garantisi
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          Hekim diploması, steril hastane ortamı, Almanca konuşan hasta danışmanı kanıtı
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#446CB5]">
                          Saç Fotoğrafı Yükleme & WhatsApp Konsültasyon
                        </td>
                      </tr>
                      <tr className="bg-white">
                        <td className="py-3.5 px-4 font-bold text-[#16202E]">
                          Körfez – Hastane & Obezite (Tüp Mide)
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          "Best bariatric hospital Istanbul", "VIP health package Turkey"
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          Arapça / İngilizce çift dil, USD ($), refakatçi ve suit oda detayları
                        </td>
                        <td className="py-3.5 px-4 text-[#334155]">
                          JCI akreditasyonu, genel hastane yoğun bakım ünitesi, multidisipliner takip
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#446CB5]">
                          Boy/Kilo (BMI) Formu & Doğrudan Çağrı
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-[11px] text-[#595F69] italic">
                  Not: Tablodaki senaryolar geçmiş kampanya tasarım şablonlarımızı göstermektedir; her kliniğin bütçesine, hekim kadrosuna ve hedef ülkesine göre özel medya planı oluşturulur.
                </p>
              </div>
            </div>

            {/* H2 #5: WhatsApp/CRM yanıt hızı */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Satış Operasyonu & Triyaj
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  WhatsApp/CRM yanıt hızı
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Sağlık turizminde en kaliteli reklamı verseniz bile, gelen başvuruya ilk 15 dakika içinde yanıt verilmezse hastanın başka bir kliniğe gitme ihtimali %70 artar. Yurt dışı hasta anlık ilgi ve güven bekler.
                </p>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Geliştirdiğimiz WhatsApp CRM entegrasyonu sayesinde, form dolduran veya mesaj atan yabancı hasta anında diline göre atanmış satış temsilcisinin ekranına düşer. Gece veya saat farkı olan ülkelerden gelen başvurular yapay zekâ destekli sesli/yazılı asistanlarla karşılanarak tıbbi ön değerlendirme başlatılır.
                </p>
              </div>
              <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_software_dashboard.jpg" 
                  alt="WhatsApp CRM Sağlık Turizmi Yanıt Hızı" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* H2 #6: Başvuru kalitesi ve hasta başı maliyet */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Bütünleşik Maliyet & CAC Ölçümü
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Mesaj maliyetinden gerçekleşen sonuca kadar ölçüm
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Kampanyaları sadece tıklama veya başvuru sayısıyla değerlendirmiyoruz. Kurumun CRM kayıtları düzenli tutulduğunda iletişim kurulabilen başvuru, operasyonel nitelik, görüşme ve gerçekleşen hizmet aşamalarını birlikte analiz ediyoruz. Medya başvuru maliyetini, medya bazlı hasta maliyetinden ve toplam edinim maliyetinden ayrı raporluyoruz.
                </p>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Nitelikli başvuru sayısı, maliyeti ve görüşmeye ilerleme oranı birlikte optimize edilir. Başvuru kalitesi tek bir reklam ayarıyla çözülemez; hedef pazarın seçimi, açılış sayfasının şeffaflığı, çağrı karşılama hızı ve tedavi teklifinin netliği bir bütün olarak çalışmalıdır.
                </p>
                <p className="pt-2 text-xs sm:text-sm font-medium text-[#446CB5]">
                  Bütçe kararında hangi maliyetin kullanılacağını <a href="/blog/saglik-turizminde-hasta-kazanma-maliyeti" className="underline font-bold hover:text-[#35558F]">CPL ve CAC rehberinde</a> açıklıyoruz.
                </p>
              </div>
              <div className="lg:col-span-5 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/international_seo_analytics.jpg" 
                  alt="Sağlık Turizmi Hasta Başı Maliyet Analizi" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* H2 #7: İlk 30 gün test planı */}
            <div className="bg-white rounded-3xl border border-[#DDE2E8] p-8 sm:p-10 shadow-xs space-y-6">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Kontrollü Bütçe Başlangıcı
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  İlk 30 gün test planı
                </h2>
                <p className="text-sm text-[#595F69]">
                  Büyük bütçeleri körlemesine yakmak yerine, ilk 30 günde riskleri minimize eden 3 aşamalı kontrollü bir doğrulama planı işletiriz:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                  <span className="text-xs font-black text-[#446CB5]">GÜN 01 – 10</span>
                  <h3 className="font-['Inter_Tight'] text-base font-bold text-[#16202E]">
                    Kurulum, Altyapı & Mevzuat
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    Yetki belgesi ve HealthTürkiye kontrolü, çok dilli landing page tasarımı, GA4 / Pixel dönüşüm etiketleri ve CRM webhook entegrasyonu.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                  <span className="text-xs font-black text-[#446CB5]">GÜN 11 – 20</span>
                  <h3 className="font-['Inter_Tight'] text-base font-bold text-[#16202E]">
                    Kontrollü Test Yayını & Filtreleme
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    Hedef ülkede sınırlı test bütçesiyle Google Arama ve Meta video kreatiflerinin yayına alınması, negatif kelime temizliği ve satış triyaj testi.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                  <span className="text-xs font-black text-[#446CB5]">GÜN 21 – 30</span>
                  <h3 className="font-['Inter_Tight'] text-base font-bold text-[#16202E]">
                    Dönüşüm Mutabakatı & Ölçekleme
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    Gelen başvuruların nitelik ve randevu oranlarının klinik satış ekibiyle ortak değerlendirilmesi; kazandıran hedef kitleye bütçe aktarımı.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EEF2F6] flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-[#595F69]">
                  Kliniğinizin branş ve hedef pazarına özel ilk 30 günlük detaylı medya planını birlikte hazırlayalım.
                </span>
                <button
                  onClick={onOpenConsultation}
                  className="px-6 py-3 rounded-xl bg-[#446CB5] hover:bg-[#35558F] text-white text-xs font-bold transition-all shadow-md cursor-pointer shrink-0"
                >
                  Ülke ve branşınıza göre medya planı isteyin
                </button>
              </div>
            </div>

            {/* H2 #8: Sık sorulan sorular */}
            <div className="space-y-6">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Performans Pazarlama FAQ
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Sık sorulan sorular
                </h2>
                <p className="text-sm text-[#595F69]">
                  Sağlık turizmi reklam yönetimi, bütçe kullanımı ve hedef ülke kampanyaları hakkında merak edilenler.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#DDE2E8] space-y-2">
                  <h3 className="font-['Inter_Tight'] text-sm font-bold text-[#16202E]">
                    Reklam bütçemizi nasıl belirlemeliyiz?
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    Bütçe; hedeflenen branşın rekabetine (diş, saç, estetik), hedef ülkenin tıklama başı maliyetlerine (İngiltere £2-£6, Almanya €1.5-€4) ve kliniğinizin aylık hasta kabul kapasitesine göre stratejik olarak modellenir.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#DDE2E8] space-y-2">
                  <h3 className="font-['Inter_Tight'] text-sm font-bold text-[#16202E]">
                    Tüm dillerde reklam yönetimi yapıyor musunuz?
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    Evet. İngilizce, Almanca, Fransızca, Arapça ve Rusça dillerinde hedef pazarın yerel kültürel dinamiklerine ve medikal terimlerine hakim uzmanlarımızla ana dilinde reklam metinleri ve açılış sayfaları hazırlarız.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#DDE2E8] space-y-2">
                  <h3 className="font-['Inter_Tight'] text-sm font-bold text-[#16202E]">
                    ChatGPT'de sağlık reklamı verilebilir mi?
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    OpenAI politikalarına göre tıbbi işlemler ve cerrahi tedaviler tüm ülkelerde ChatGPT Ads için izin dışıdır. Bu nedenle tıbbi reklam için Google ve Meta kullanılırken; ChatGPT'de yer almak için organik GEO stratejisi uygulanır.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#DDE2E8] space-y-2">
                  <h3 className="font-['Inter_Tight'] text-sm font-bold text-[#16202E]">
                    Reklam hesaplarının mülkiyeti kime ait olur?
                  </h3>
                  <p className="text-xs text-[#595F69] leading-relaxed">
                    Tüm Google Ads ve Meta Business Manager hesapları %100 kliniğinize ait olur. Ajans olarak yönetici veya ortak erişimiyle çalışır; tüm veriye, harcama faturalarına ve dönüşüm geçmişine şeffaf erişiminizi sağlarız.
                  </p>
                </div>
              </div>
            </div>

            {/* Performans Pazarlama İlgili Strateji ve Metrik Rehberleri */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#EEF3FB]/50 border border-[#446CB5]/20 space-y-4">
              <h3 className="font-['Inter_Tight'] text-lg font-bold text-[#222222]">
                Performans Pazarlama & Ölçüm Rehberleri
              </h3>
              <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                Kampanya mimarinizi, CPL ve CAC formüllerinizi ve mevzuat uyumunuzu derinleştirmek için hazırladığımız güncel rehberler:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold pt-2">
                <Link to="/blog/saglik-turizmi-performans-pazarlama" className="p-3.5 rounded-xl border border-[#DDE2E8] bg-white hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block">
                  CPL, CAC ve Kampanya Ölçümü →
                </Link>
                <Link to="/blog/saglik-turizmi-pazarlamasi-nasil-yapilir" className="p-3.5 rounded-xl border border-[#DDE2E8] bg-white hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block">
                  2026 Pazarlama Stratejisi →
                </Link>
                <Link to="/blog/saglik-turizminde-hasta-kazanma-maliyeti" className="p-3.5 rounded-xl border border-[#DDE2E8] bg-white hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block">
                  Hasta Edinme Maliyeti (CAC) Hesabı →
                </Link>
                <Link to="/blog/saglik-turizmi-reklam-mevzuati-2026" className="p-3.5 rounded-xl border border-[#DDE2E8] bg-white hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block">
                  2026 Reklam Mevzuatı Kuralları →
                </Link>
              </div>
            </div>

          </div>
        ) : serviceId === 'uluslararasi-seo-hizmeti' || serviceId === 'seo' ? (
          <div className="space-y-20 pt-10">
            
            {/* SEO Section 1: Uluslararası SEO & Hedef Ülkelerde Görünürlük */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Uluslararası Arama Stratejisi
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Hedef Ülkelerde ve Dillerde Daha Fazla Görünürlük
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Bir şirketin Türkiye'de Google'da iyi sıralamalar alması, İngiltere'de veya Almanya'da da aynı performansı göstereceği anlamına gelmez. İçerikleri sadece tercüme etmek yeterli değildir; İngiltere, ABD, Almanya, Fransa veya Körfez ülkelerinin gerçek arama niyetlerine ve dil kullanımına göre yerelleştirilmiş Uluslararası SEO stratejisi oluşturuyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/international_seo_analytics.jpg" 
                  alt="Uluslararası SEO Hizmeti" 
                  className="w-full h-[320px] object-cover"
                />
              </div>
            </div>

            {/* SEO Section 2: On-Page SEO & Topic Cluster Mimarisi */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  On-Page SEO & Content Strategy
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  On-Page SEO ve Topic Cluster İçerik Mimarisi
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  SEO yalnızca belirli anahtar kelimeleri sayfada tekrar etmek değildir. Sayfa başlıkları, H1-H3 başlık hiyerarşisi, meta title/description optimizasyonu, iç linkleme (internal linking), Schema.org işaretlemeleri ve E-E-A-T uyumlu konu kümeleri (topic cluster) kurarak Google'ın ve kullanıcıların içeriği eksiksiz anlamasını sağlıyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/hero_health_tech.jpg" 
                  alt="On-Page SEO & İçerik Mimarisi" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* SEO Section 3: Teknik SEO Altyapısı */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Teknik SEO & Core Web Vitals
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Kusursuz Teknik SEO Altyapısı
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Güçlü bir içerik zayıf bir teknik altyapı üzerine kurulduğunda sonuç sınırlı kalır. Core Web Vitals, site hızı, mobil uyumluluk, indeksleme denetimleri, canonical yapılandırması, sitemap, hreflang etiketleri ve robots.txt tarama bütçesi optimizasyonları ile sitenizin teknik sağlığını en üst seviyeye çıkartıyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_ai_dashboard.jpg" 
                  alt="Teknik SEO Analitiği" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* SEO Section 4: Off-Page SEO & Etik Dijital PR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Off-Page SEO & Digital PR
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Etik Dijital PR ve Dijital Otorite İnşası
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Google yalnızca sitenizin kendi içinde söylediğine bakmaz; dijital dünyadaki otoritenizi de değerlendirir. Yüzlerce kalitesiz paravan blog (PBN) yerine sektörünüz ve hedef ülkenizle doğrudan alakalı otoriter yayın organlarında Dijital PR ve doğal bağlantı profili oluşturuyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/aesthetic_case_visual.jpg" 
                  alt="Off-Page SEO & Dijital PR" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* SEO Section 5: Sağlık Turizmi & B2B Ticari Görünürlük */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Ticari Niyet Odaklı Sıralamalar
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Yüksek Ticari Niyet Taşıyan Arama Hedeflemesi
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  "Dental implant Turkey price" veya "Hair transplant Istanbul cost" gibi doğrudan karar verme ve satın alma aşamasındaki aramaları hedefliyoruz. Sıralamada birinci olmak tek başına yeterli değildir; amacımız doğru kullanıcıyı doğru sayfaya getirerek ticari talep üretmektir.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/dental_case_visual.jpg" 
                  alt="Sağlık Turizmi SEO Kurgusu" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* SEO Advisory Conclusion Block */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#EEF3FB]/50 border border-[#446CB5]/20 space-y-4">
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-[#222222]">
                SEO + GEO Bütünleşik Büyüme Stratejisi
              </h3>
              <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                SEO ve GEO'yu birbirinin rakibi değil, aynı görünürlük piramidinin katmanları olarak yönetiyoruz. Google organik sonuçlarında birinci sayfada görünürken ChatGPT ve Gemini cevaplarında referans gösterilen marka olmak için bizimle iletişime geçin.
              </p>
            </div>

          </div>
        ) : serviceId === 'web-sitesi-landing-page' || serviceId === 'web-sitesi' ? (
          <div className="space-y-20 pt-10">
            
            {/* Web Section 1: Dönüşüm Odaklı Web Tasarımı */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Dönüşüm Odaklı Tasarım Mimarisi
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Dönüşüm Odaklı Web Sitesi ve Landing Page Tasarımı
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Bir web sitesi yalnızca güzel görünmek için yapılmamalı. Özellikle sağlık turizmi, ihracat, hizmet sektörü ve performans pazarlama tarafında web sitenizin asıl görevi ziyaretçiyi doğru şekilde yönlendirmek, güven oluşturmak ve potansiyel müşteriyi iletişime geçmeye teşvik etmektir. Amacımız yalnızca ziyaretçi çekmek değil; ziyaretçiyi nitelikli lead'e dönüştürmektir.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/web_landing_page_design.jpg" 
                  alt="Dönüşüm Odaklı Web Sitesi Tasarımı" 
                  className="w-full h-[320px] object-cover"
                />
              </div>
            </div>

            {/* Web Section 2: Yüksek Dönüşüm Sağlayan Landing Page Yapıları */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  High-Converting Landing Pages
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Google Ads ve Meta Ads İçin Özel Landing Page'ler
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Reklam Kampanyalarında kullanıcıyı genel ana sayfaya göndermek veri kaybıdır. Google Ads arama niyetine özel teklif sayfaları; Meta Ads (Instagram/Facebook) için ise ikna süreci güçlü, video, referans ve sosyal kanıt odaklı landing page'ler hazırlıyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_software_dashboard.jpg" 
                  alt="Google Ads ve Meta Ads Landing Page" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* Web Section 3: Sağlık Turizmi & Hedef Ülkeye Özel Tasarımlar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Sağlık Turizmi & Hedef Ülke Tasarımları
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Sağlık Turizmine ve Hedef Ülkeye Özel Tasarımlar
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Diş klinikleri, saç ekim merkezleri, estetik cerrahi, tüp bebek ve obezite cerrahisi gibi spesifik tedaviler için İngiltere, Almanya, Fransa ve Körfez ülkelerinin hasta psikolojisine, para birimine ve güven kriterlerine uygun dilde ve yapıda sayfalar tasarlıyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/dental_case_visual.jpg" 
                  alt="Sağlık Turizmi Özel Landing Page" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* Web Section 4: CRM ve Otomasyon Entegrasyonları */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Anlık CRM & Otomasyon Bağlantısı
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  CRM ve Otomasyonlarla Birlikte Çalışan Web Siteleri
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Form doldurulan veri bir e-posta kutusunda beklemez. Form gönderildiği anda veri CRM'e aktarılır, kampanya kaynağı etiketlenir, ilgili satış danışmanına atama yapılır ve anında otomatik WhatsApp/E-posta mesaj akışı tetiklenir.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_ai_dashboard.jpg" 
                  alt="CRM & Otomasyon Entegrasyonu" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* Web Section 5: Hızlı, Mobil Uyumlu, SEO & GEO Altyapısı */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Core Web Vitals & SEO/GEO Mimarisi
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Mobil Öncelikli, Ultra Hızlı, SEO & GEO Uyumlu Kodlama
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Mobilde birkaç saniyelik gecikme kullanıcının sayfayı terk etmesine neden olur. Kod yapısı, Core Web Vitals, mobil UX, semantik HTML, Schema.org ve GA4/Tag Manager/Meta Pixel dönüşüm takibi altyapıda doğuştan hazır olarak sunulur.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/international_seo_analytics.jpg" 
                  alt="SEO & GEO Uyumlu Hızlı Altyapı" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* Web Advisory Conclusion Block */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#EEF3FB]/50 border border-[#446CB5]/20 space-y-4">
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-[#222222]">
                Web Sitesi + CRM + Reklam + Otomasyon Birlikteliği
              </h3>
              <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                Web sitesini tek başına bir tasarım işi olarak görmüyoruz; reklam, satış, CRM ve otomasyon süreçlerinizin merkezinde çalışan bir dijital satış altyapısı kuruyoruz. Projenizi başlatmak için bizimle iletişime geçin.
              </p>
            </div>

          </div>
        ) : serviceId === 'yapay-zeka-otomasyon' || serviceId === 'yapay-zeka' ? (
          <div className="space-y-20 pt-10">
            
            {/* AI Section 1: Yapay Zeka Destekli Otomasyon Nedir? */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Geleceğin Dijital Satış Operasyonu
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Yapay Zeka ve Otomasyon Çözümleri
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Yapay zeka artık yalnızca soru cevaplayan bir araç değil. Doğru kurgulandığında arama yapabilir, mesajlara cevap verebilir, leadleri takip edebilir, e-posta gönderebilir, CRM’e veri işleyebilir ve satış ekibiniz adına aksiyonları otomatik başlatabilir. Overseas Marketing olarak CRM ile entegre çalışan bütünleşik AI ve otomasyon sistemleri geliştiriyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/ai_automation_ecosystem.jpg" 
                  alt="Yapay Zeka ve Otomasyon Ekosistemi" 
                  className="w-full h-[320px] object-cover"
                />
              </div>
            </div>

            {/* AI Section 2: AI Call Agent & Sesli Arama Yönetimi */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Voice AI & Telefon Aramaları
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  AI Call Agent: Gelen ve Giden Aramaları Otomatikleştiriın
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Satış ekiplerinde en büyük sorun kaçırılan telefon aramaları ve geç dönüşlerdir. AI Call Agent 7/24 gelen çağrıları karşılar, hastanın sorularını yanıtlar, randevu talebi oluşturur ve bilgileri CRM'e aktarır. Ayrıca ulaşılmayan leadler için otomatik dış arama senaryoları çalıştırır.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/ai_call_agent_mockup.jpg" 
                  alt="AI Call Agent Sesli Karşılama" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* AI Section 3: Omnichannel Chatbot (WhatsApp, Instagram, Facebook & Web) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Omnichannel AI Chatbot
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  WhatsApp, Instagram, Facebook ve Web Chat Yapay Zeka Botu
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Farklı mesajlaşma kanallarından gelen yüksek hacimli mesajları tek bir CRM altyapısında buluşturuyoruz. WhatsApp, Instagram DM, Facebook Messenger ve Web Chat botlarımız müşterilerin ilk sorularını yanıtlar, dil ve ülke bazlı triyaj yapar ve hazır lead'leri satış danışmanına iletir.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_software_dashboard.jpg" 
                  alt="Omnichannel WhatsApp ve Instagram Chatbot" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* AI Section 4: E-posta Botu & Otomatik Takip Akışları */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Smart Mail Bot & Drip Flows
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Yapay Zeka E-posta Botu ve Otomatik Takip Sistemleri
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Gelen e-postaların konusunu ve müşteri niyetini analiz eden yapay zeka botumuz, taslak yanıtlar hazırlar ve teklif gönderildikten sonra 3. ve 7. günlerde cevapsız kalan mailler için otomatik hatırlatma akışları çalıştırır.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_ai_dashboard.jpg" 
                  alt="AI E-posta Botu & Otomatik Takip" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* AI Section 5: Lead Scoring & Konuşma Analizi */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Lead Scoring & Conversation Intelligence
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Yapay Zeka Destekli Lead Scoring ve Konuşma Analizi
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Her lead aynı değerde değildir. Yapay zeka sistemimiz mesaj içerikleri, etkileşim sıklığı ve satın alma niyetine göre leadleri puanlar. Ses kayıtları ve mesajlaşmalar analiz edilerek müşterilerin en çok hangi konularda tereddüt ettiği satış ekibine raporlanır.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/hero_health_tech.jpg" 
                  alt="Lead Scoring & Konuşma Analizi" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* AI Advisory Conclusion Block */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#EEF3FB]/50 border border-[#446CB5]/20 space-y-4">
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-[#222222]">
                7/24 Kesintisiz Dijital Satış Operasyonu
              </h3>
              <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                Yapay zeka insan satış ekibinin yerini almak için değil, tekrar eden rutin işleri sıfırlayarak ekibinizin daha yüksek değerli görüşmelere odaklanmasını sağlamak için konumlandırılır. Kurumunuza özel AI ve otomasyon mimarisi için bizimle iletişime geçin.
              </p>
            </div>

          </div>
        ) : serviceId === 'geo-generative-engine-optimization' || serviceId === 'geo' ? (
          <div className="space-y-20 pt-10">
            
            {/* GEO Section 1: GEO Nedir? & Yapay Zeka Arama Dönüşümü */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Generative Engine Optimization
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Sağlık Turizmi GEO: Yapay Zekâ Aramalarında Doğru Klinik Bilgisi
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Klinik ve hekim bilgilerinizin yapay zekâ destekli araştırmalarda doğru anlaşılması için teknik erişilebilirlik, açık kurum kimliği, kaynaklı içerik ve tutarlı dijital bilgiler üzerinde çalışıyoruz. Görünürlüğü örnek sorgular, kaynak bağlantıları ve erişilebilen yönlendirme verileriyle izliyoruz.
                </p>
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#DDE2E8] space-y-2 text-xs sm:text-sm text-[#595F69]">
                  <strong className="text-[#16202E] block font-semibold">GEO çalışmasında neleri düzenliyoruz?</strong>
                  <p>
                    Kurum adı, konum, hekim profilleri ve hizmet kapsamını tutarlı bir bilgi yapısına dönüştürüyoruz. Mevcut içeriklerin erişilebilirliğini, soruları cevaplama kalitesini ve ilgili sayfalar arasındaki bağlantıları geliştiriyoruz. Yapılandırılmış veriyi sayfadaki gerçek bilgilerle eşleştiriyor, farklı araştırma sorularındaki görünürlüğü düzenli örneklerle değerlendiriyoruz.
                  </p>
                  <p className="pt-1 italic">
                    Marka anılması, kaynak olarak gösterilme, siteye ziyaret ve iletişim talebi ayrı göstergelerdir. Tek bir testte görünmek kalıcı görünürlük anlamına gelmez. Yapay zekâ sistemlerinin cevapları ve kaynak seçimi değişebilir; öneri veya sıralama garantisi verilmez.
                  </p>
                  <p className="pt-2 font-medium text-[#446CB5]">
                    GEO'nun reklam, web sitesi ve CRM ile ilişkisini <a href="/blog/yurt-disindan-hasta-nasil-bulunur" className="underline font-bold hover:text-[#35558F]">uluslararası hasta kazanım rehberinde</a> inceleyebilirsiniz.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/geo_ai_search.jpg" 
                  alt="GEO Yapay Zeka Aramaları" 
                  className="w-full h-[320px] object-cover"
                />
              </div>
            </div>

            {/* GEO Section 2: Hedef Ülkede Görünmek */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  International GEO & Target Markets
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Asıl Hedef Türkiye'de Değil, Hastanın Bulunduğu Ülkede Görünmek
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Uluslararası çalışan markaların yaptığı en büyük hatalardan biri SEO çalışmalarını yalnızca kendi bulunduğu ülkeye göre planlamaktır. Manchester'da, Birmingham'da veya Londra'da yaşayan ve Türkiye'de implant yaptırmayı düşünen hastanın ChatGPT veya Gemini'ye sorabileceği soruları hedef pazar analiziyle GEO stratejisine dönüştürüyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/hero_health_tech.jpg" 
                  alt="Uluslararası Hedef Ülke SEO" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* GEO Section 3: İngiltere Dental Implant Vaka Örneği & Prompt Araştırması */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Conversational Search & Prompt Research
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Soru Niyeti ve Prompt Analizi
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  İngiltere'den hasta hedefleyen bir diş kliniği için yalnızca "Dental implant Turkey" kelimesine odaklanmak yetmez. "Is Turkey safe for dental implants?", "Why are dental implants cheaper in Turkey?", "Which dental clinic in Istanbul is best for British patients?" gibi karar verme evresindeki doğal konuşma dili sorularına yanıt veren bilgi ekosistemi kuruyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/dental_case_visual.jpg" 
                  alt="Dental Implant GEO Örneği" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* GEO Section 4: Entity SEO & "Best Dental Clinic in Istanbul" */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Entity SEO & Digital Footprint
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  “Best Dental Clinic in Istanbul” Aramasında Nasıl Görünülür?
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Web sitenize yüzlerce kez "best clinic" yazmak sizi en iyi klinik yapmaz. Yapay zeka sistemlerinin markayı anlaması için doktor deneyimi, tedavi teknolojileri, JCI akreditasyonu, gerçek hasta yorumları, Schema.org veri yapıları ve otoriter üçüncü taraf kaynaklarda dijital marka otoritesi inşa ediyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/aesthetic_case_visual.jpg" 
                  alt="Entity SEO & Marka Anlaşılabilirliği" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* GEO Section 5: Topical Authority & Teknik SEO */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Topical Authority & Multilingual Hreflang
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Topical Authority ve Teknik SEO Altyapısı
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Teknik SEO, GEO çalışmalarının altyapısını oluşturur. Sayfaların indekslenmesi, sitemap, canonical, hreflang implementasyonu, llms.txt bot yönetimi, sayfa performansı ve mobil deneyim ile yapay zekanın sitenizi eksiksiz taramasını sağlıyoruz.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_ai_dashboard.jpg" 
                  alt="Topical Authority & Teknik SEO" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* GEO Advisory Conclusion Block */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#EEF3FB]/50 border border-[#446CB5]/20 space-y-4">
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-[#222222]">
                Overseas Marketing GEO Danışmanlığı
              </h3>
              <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                Hedef pazarınızı ve izlemek istediğiniz soruları paylaşın. Klinik bilgilerinin doğruluğunu, marka anılmalarını ve kaynak bağlantılarını ölçmek için birlikte bir plan hazırlayalım.
              </p>
            </div>

          </div>
        ) : serviceId === 'saglik-turizmi-crm-yazilimi' || serviceId === 'ozel-crm-yazilimi' || serviceId === 'ozel-crm' ? (
          <div className="space-y-20 pt-10">
            
            {/* CRM Section 1: Klasik CRM Neden Yeterli Değil? */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Başvuru Takibi ve Ekip Koordinasyonunu Düzenleyen CRM
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Başvurunun hangi aşamada beklediğini görün
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Form, WhatsApp ve çağrı üzerinden gelen başvuruları tekilleştirilmiş kayıtlarla takip edin. Her kayıt için sorumlu kişi, iletişim dili, aşama ve bir sonraki işlem zamanı tanımlayın. Otomatik karşılama ile nitelikli insan yanıtını ayrı ölçün; kayıp nedenlerini reklam ve koordinasyon ekiplerinin birlikte kullanabileceği raporlara dönüştürün.
                </p>
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#DDE2E8] space-y-2 text-xs sm:text-sm text-[#595F69]">
                  <p>
                    Piyasadaki hazır CRM yazılımları kullanıcı başına aylık ücretlerle çalışır ve sağlık turizmine özel aşamaları içermez. Overseas Marketing olarak operasyonunuza göre şekillenen, kişi başı lisans sınırına takılmayan özelleştirilebilir sağlık turizmi CRM altyapısı sunuyoruz.
                  </p>
                  <p className="pt-2 font-medium text-[#446CB5]">
                    Başvuruları operasyonel kriterlerle değerlendirmek için <a href="/blog/saglik-turizminde-lead-kalitesi" className="underline font-bold hover:text-[#35558F]">lead kalitesi rehberini</a>, edinim giderlerini sonuçlarla ilişkilendirmek için <a href="/blog/saglik-turizminde-hasta-kazanma-maliyeti" className="underline font-bold hover:text-[#35558F]">hasta kazanma maliyeti rehberini</a> inceleyin.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_software_dashboard.jpg" 
                  alt="Sağlık Turizmi Özel CRM Yazılımı" 
                  className="w-full h-[320px] object-cover"
                />
              </div>
            </div>

            {/* CRM Section 2: Siz Hastayı Unutabilirsiniz, Sistem Unutmaz */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Otomatik Takip & Yeniden Kazanım
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Siz Hastayı Unutabilirsiniz, Sistem Unutmaz
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Bir yıl önce iletişime geçmiş ancak o dönem tedaviye hazır olmayan hastayı satış ekibiniz unutabilir. Ancak hasta veriniz en değerli pazarlama varlığınızdır. Geliştirdiğimiz CRM altyapısı 3 ay, 6 ay ve 1 yıl sonra otomatik hatırlatmalar ve takip senaryoları oluşturarak unutulan leadleri yeniden aktif satış ekosistemine dahil eder.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/crm_ai_dashboard.jpg" 
                  alt="CRM Otomatik Takip Senaryoları" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* CRM Section 3: Yapay Zeka Destekli CRM & Konuşma Analizi */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Yapay Zeka Destekli Analiz
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  Yapay Zeka Destekli Sağlık Turizmi CRM
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Yapay zeka modülümüz hasta mesajlarını analiz eder, konuşmaları özetler, hastanın tedavi niyetini ve satın alma olasılığını belirler. Uzun süredir yanıt verilmeyen leadleri tespit eder ve satış ekibinizin en kaliteli hasta adaylarına odaklanmasını sağlar.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/ai_call_agent_mockup.jpg" 
                  alt="Yapay Zeka Destekli CRM Konuşma Özetleri" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* CRM Section 4: WhatsApp, Instagram, Facebook ve Telefon Kaydı */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Omnichannel İletişim & Veri Güvenliği
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  WhatsApp, Instagram, Facebook ve Telefon Görüşmeleri Tek CRM'de
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Satış danışmanının telefonunda kalan WhatsApp mesajları veya telefon kayıtsızlığı şirket için veri kaybıdır. Tüm temas noktaları tek bir hasta profilinde birleşir. Telefon görüşmeleri kayıt altına alınabilir ve ses kaydı yapay zeka tarafından analiz edilerek danışman performans raporlarına dönüştürülür.
                </p>
              </div>
              <div className="lg:col-span-6 lg:order-1 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/hero_health_tech.jpg" 
                  alt="Omnichannel WhatsApp & Telefon Entegrasyonu" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* CRM Section 5: CRM + AI Call Agent + Otomasyon Ekosistemi */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#EEF3FB] text-[#446CB5] text-xs font-bold uppercase">
                  Bütünleşik Sağlık Turizmi Ekosistemi
                </div>
                <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                  CRM + AI Call Agent + Otomasyon Birlikteliği
                </h2>
                <p className="text-sm sm:text-base text-[#595F69] leading-relaxed">
                  Geliştirdiğimiz CRM; AI Call Agent (Yapay Zeka Sesli Çağrı Temsilcisi), WhatsApp otomasyonları ve cron job sistemleriyle entegre çalışır. Yeni lead geldiğinde otomatik mesaj atar, sesli arama planlar ve görüşme sonuçlarını anında satış temsilcisinin paneline aktarır.
                </p>
              </div>
              <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-[#DDE2E8]">
                <img 
                  src="/images/dental_case_visual.jpg" 
                  alt="CRM & AI Otomasyon Ekosistemi" 
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            {/* CRM Advisory Conclusion Block */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#EEF3FB]/50 border border-[#446CB5]/20 space-y-4">
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-[#222222]">
                Hazır CRM Değil, İş Modelinize Göre Geliştirilen Bir Sistem
              </h3>
              <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                Hastaneler, diş klinikleri, saç ekim merkezleri, estetik cerrahi klinikleri ve uluslararası hasta departmanları için iş süreçlerinizi analiz ediyor ve operasyonunuza birebir uyan özel CRM yazılımını kuruyoruz. Demo ve analiz için bizimle iletişime geçin.
              </p>
            </div>

          </div>
        ) : serviceId === 'saglik-turizmi-araci-kurulus-pazarlama' ? (
          /* Dedicated Section for Authorized Intermediaries (Aracı Kuruluşlar) */
          <div className="space-y-12 text-left">
            {/* Header & Framework */}
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#DDE2E8] shadow-sm space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#446CB5]/10 text-[#446CB5]">
                <ShieldCheck className="w-3.5 h-3.5" /> 2025 Yönetmeliği ve USHAŞ Uyumlu Acente Büyüme Modeli
              </div>
              <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                Yetkili Sağlık Turizmi Aracı Kuruluşları İçin B2B Hasta Kazanım Ekosistemi
              </h2>
              <p className="text-sm sm:text-base text-[#595F69] leading-relaxed max-w-4xl">
                26 Nisan 2025 tarihli Resmî Gazete’de yayımlanan yönetmelik uyarınca sağlık turizmi aracı kuruluşları; anlaşmalı yetkili sağlık tesisleriyle birlikte yabancı hastaya ulaşım, konaklama ve tedavi organizasyonu sunan ruhsatlı seyahat acenteleridir. Overseas Marketing; yetki belgeli aracı kuruluşların küresel pazarda güven inşa etmesi, sözleşmeli hastane ağlarını şeffafça sunması ve 7/24 çok dilli CRM ile başvuru kaçırmamasını sağlayan büyüme altyapısını kurar.
              </p>
            </div>

            {/* 3 Strategic Pillars for Facilitators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-3xl bg-white border border-[#DDE2E8] shadow-sm space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3FB] text-[#446CB5] flex items-center justify-center font-bold text-base">
                  01
                </div>
                <h3 className="font-['Inter_Tight'] text-lg font-bold text-[#222222]">
                  Şeffaf Hastane & Hekim Ağı İletişimi
                </h3>
                <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                  Hastalar acenteden çok tedavi olacakları hekime güvenir. Acentenizin sözleşmeli çalıştığı A Plus hastaneleri, hekimlerin cerrahi uzmanlıklarını ve vaka sonuçlarını mevzuata uygun biçimde açılış sayfalarında konumlandırıyoruz.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-[#DDE2E8] shadow-sm space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3FB] text-[#446CB5] flex items-center justify-center font-bold text-base">
                  02
                </div>
                <h3 className="font-['Inter_Tight'] text-lg font-bold text-[#222222]">
                  7/24 Çok Dilli WhatsApp Satış Hunisi
                </h3>
                <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                  İngiltere, DACH veya Körfez’den gelen aracı kuruluş başvurularını anında karşılayan, dil tespit eden ve hastadan tedavi röntgeni/fotoğrafı toplayarak koordinatörün önüne hazır dosya koyan akıllı CRM sistemleri kuruyoruz.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-[#DDE2E8] shadow-sm space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3FB] text-[#446CB5] flex items-center justify-center font-bold text-base">
                  03
                </div>
                <h3 className="font-['Inter_Tight'] text-lg font-bold text-[#222222]">
                  Mevzuata Uygun Performans Reklamları
                </h3>
                <p className="text-xs sm:text-sm text-[#595F69] leading-relaxed">
                  12 Kasım 2025 Tanıtım Yönetmeliği ve HealthTürkiye portalı kriterlerine tam uyumlu, Türkiye IP’lerinin hariç tutulduğu, ceza riski taşımayan Google Ads ve Meta Ads kampanyaları yönetiyoruz.
                </p>
              </div>
            </div>

            {/* Sabit Marka Ayrımı ve Hukuki Uyarı */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-100 border border-slate-300 text-slate-800 space-y-2 text-xs sm:text-sm leading-relaxed">
              <h4 className="font-bold text-sm text-[#0B1528] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#446CB5]" /> Önemli Kurumsal ve Hukuki Ayrım:
              </h4>
              <p>
                Overseas Marketing bir uluslararası sağlık turizmi aracı kuruluşu veya seyahat acentesi <strong>değildir</strong>. Kuruluşumuz yetki belgesi vermez, satmaz veya hastane aracılığı yapmaz. Biz; Sağlık Bakanlığı yetki belgesine sahip aracı kuruluşlara ve kliniklere dijital pazarlama, uluslararası SEO, GEO ve CRM otomasyonu danışmanlığı sunan bir büyüme ajansıyız.
              </p>
            </div>

            {/* Bilgilendirici İç Linkler */}
            <div className="p-8 rounded-3xl bg-white border border-[#DDE2E8] shadow-sm space-y-4">
              <h4 className="font-['Inter_Tight'] font-bold text-base text-[#222222]">
                Aracı Kuruluşlar İçin İlgili Resmî Mevzuat ve Strateji Rehberleri:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-semibold">
                <Link to="/blog/saglik-turizmi-araci-kurulus-yetki-belgesi" className="p-3.5 rounded-xl border border-[#DDE2E8] hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block bg-[#F8FAFC]">
                  Aracı Kuruluş Yetki Belgesi Şartları →
                </Link>
                <Link to="/saglik-turizmi-acentesi-acmak" className="p-3.5 rounded-xl border border-[#DDE2E8] hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block bg-[#F8FAFC]">
                  Sağlık Turizmi Acentası Nasıl Kurulur? →
                </Link>
                <Link to="/blog/tursab-saglik-turizmi-belgesi-farki" className="p-3.5 rounded-xl border border-[#DDE2E8] hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block bg-[#F8FAFC]">
                  TÜRSAB ile USHAŞ Yetki Belgesi Farkı →
                </Link>
                <Link to="/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari" className="p-3.5 rounded-xl border border-[#DDE2E8] hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block bg-[#F8FAFC]">
                  Yetki Belgesi Başvuru Formları (EK-1/B) →
                </Link>
                <Link to="/blog/turkiyede-saglik-turizmi-yapan-acentalar" className="p-3.5 rounded-xl border border-[#DDE2E8] hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block bg-[#F8FAFC]">
                  Yetkili Aracı Kuruluş Sicil Sorgulama →
                </Link>
                <Link to="/blog/saglik-turizminde-chatbot" className="p-3.5 rounded-xl border border-[#DDE2E8] hover:border-[#446CB5] hover:text-[#446CB5] transition-colors block bg-[#F8FAFC]">
                  Acenteler İçin Chatbot & WhatsApp CRM →
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Fallback Standard Modular View for other services */
          <div className="p-8 sm:p-12 rounded-3xl bg-[#ffffff] border border-[#DDE2E8] shadow-sm space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#446CB5]">
                Kapsam & Teslimatlar
              </div>
              <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
                Bu Hizmette Ne Teslim Edilir?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.deliverables.map((deliv, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#DDE2E8] space-y-2 hover:border-[#446CB5] transition-all">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF3FB] text-[#446CB5] font-bold text-xs flex items-center justify-center">
                    0{idx + 1}
                  </div>
                  <div className="font-['Inter_Tight'] font-bold text-sm text-[#222222]">{deliv}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Deep-Dive SSS (Search & Filter System for 32 FAQs) */}
        <div className="max-w-4xl mx-auto space-y-8 pt-8">
          
          <div className="text-center space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#446CB5]">
              {isEn ? 'Knowledge Base & FAQ' : 'Bilgi Tabanı & SSS'}
            </div>
            <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#222222]">
              {service.title} {isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}
            </h2>
            <p className="text-xs sm:text-sm text-[#595F69]">
              {isEn 
                ? 'Comprehensive guidance on ad platforms, strategic budgeting, lead flows, and regulatory compliance.'
                : 'Platformlar, stratejik planlama, bütçelendirme ve yasal koşullar hakkında detaylı bilgilendirme.'}
            </p>
          </div>

          {/* FAQ Filter Tools */}
          <div className="space-y-4">
            
            {/* Search Input */}
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 text-[#595F69] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={isEn ? 'Search questions (e.g., budget, Google, CRM, lead)...' : 'Arama yapın (örn: bütçe, Google, Yandex, form)...'}
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#DDE2E8] text-xs focus:outline-none focus:border-[#446CB5] shadow-xs"
              />
            </div>

            {/* Sub-Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {faqCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    faqCategory === cat
                      ? 'bg-[#446CB5] text-white'
                      : 'bg-white text-[#595F69] border border-[#DDE2E8] hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* FAQ Accordion Render */}
          <div className="space-y-3">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#DDE2E8] overflow-hidden shadow-xs text-left"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xl bg-[#EEF3FB] text-[#446CB5] shrink-0">
                        {getFaqGroup(item.q)}
                      </span>
                      <span className="font-['Inter_Tight'] text-sm sm:text-base font-bold text-[#222222]">
                        {item.q}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-[#446CB5] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#595F69] leading-relaxed border-t border-[#DDE2E8]/60 bg-white pt-2 pl-6">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#DDE2E8] text-xs text-[#595F69]">
                {isEn ? 'No questions matched your search. Try another query or contact us.' : 'Kriterlere uygun soru bulunamadı. Lütfen üstteki filtreleri değiştirin veya bize sorun.'}
              </div>
            )}
          </div>

        </div>

        {/* Bidirectional Mesh: Sub-services (If Hub) */}
        {relations?.subServices && relations.subServices.length > 0 && (
          <section className="bg-white p-8 sm:p-10 rounded-3xl border border-[#DDE2E8]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF3FB] text-[#446CB5] text-xs font-bold mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>{isEn ? 'Specialized Sub-Services' : 'Bu Ailenin Özel Alt Hizmetleri'}</span>
            </div>
            <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-extrabold text-[#16202E] mb-3">
              {isEn ? `Dedicated Solutions Under ${service.title}` : `${service.title} Ailesine Bağlı Uygulama Alanları`}
            </h2>
            <p className="text-sm text-[#595F69] max-w-3xl mb-8 leading-relaxed">
              {isEn
                ? 'Deploy these focused capabilities independently or as part of an integrated international growth retainer.'
                : 'Bu uzmanlık alanlarını bağımsız olarak devreye alabilir veya entegre büyüme planınız kapsamında yönetebilirsiniz.'}
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {relations.subServices.map((sub, sIdx) => (
                <div key={sIdx} className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#DDE2E8] hover:border-[#446CB5] transition-all flex flex-col justify-between group">
                  <div>
                    <h3 className="font-bold text-lg text-[#16202E] group-hover:text-[#446CB5] transition-colors mb-2">
                      {isEn ? sub.titleEn : sub.title}
                    </h3>
                    <p className="text-xs text-[#595F69] leading-relaxed mb-4">
                      {isEn ? sub.descEn : sub.desc}
                    </p>
                  </div>
                  <Link
                    to={sub.url}
                    className="font-bold text-xs text-[#446CB5] hover:underline inline-flex items-center gap-1.5 self-start pt-2"
                  >
                    <span>{isEn ? 'Explore Sub-Service' : 'Alt Hizmeti İncele'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bidirectional Mesh: Sibling Services (If Sub-Service) */}
        {relations?.siblingServices && relations.siblingServices.length > 0 && (
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-[#DDE2E8]">
            <div className="text-xs font-bold text-[#446CB5] uppercase tracking-wider mb-2">
              {isEn ? 'Sibling Capabilities' : 'Aynı Ailedeki Diğer Çözümler'}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {relations.siblingServices.map((sib, sbIdx) => (
                <Link
                  key={sbIdx}
                  to={sib.url}
                  className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#DDE2E8] hover:border-[#446CB5] text-xs font-bold text-[#16202E] hover:text-[#446CB5] transition-all flex items-center gap-1.5"
                >
                  <span>{isEn ? sib.titleEn : sib.title}</span>
                  <ArrowRight className="w-3 h-3 text-[#446CB5]" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Bidirectional Mesh: Specialties, Markets & Guide Articles */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-[#DDE2E8] space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF3FB] text-[#446CB5] text-xs font-bold mb-3">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{isEn ? 'Ecosystem Integration' : 'Entegre Ekosistem Bağlantıları'}</span>
            </div>
            <h2 className="font-['Inter_Tight'] text-2xl font-bold text-[#16202E]">
              {isEn ? `How ${service.title} Connects with Specialties & Markets` : `${service.title} ile Bağlantılı Branşlar ve Hedef Pazarlar`}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-2 border-t border-slate-100">
            {/* Related Specialties */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-[#16202E] flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#446CB5]" />
                  <span>{isEn ? 'Related Specialties' : 'Öncelikli Klinik Branşlar'}</span>
                </h3>
                <Link to="/sektorler" className="text-[11px] font-bold text-[#446CB5] hover:underline">
                  {isEn ? 'All (15)' : 'Tümü (15)'}
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {relations?.relatedBranches?.map((br, bIdx) => (
                  <li key={bIdx}>
                    <Link
                      to={`/${br.slug}`}
                      className="text-[#595F69] hover:text-[#446CB5] transition-colors flex items-center justify-between p-2 rounded-lg hover:bg-[#F8FAFC]"
                    >
                      <span>{isEn ? br.titleEn : br.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Markets */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-[#16202E] flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#446CB5]" />
                  <span>{isEn ? 'Target Country Corridors' : 'Hedef Ülke Koridorları'}</span>
                </h3>
                <Link to="/ulkeler" className="text-[11px] font-bold text-[#446CB5] hover:underline">
                  {isEn ? 'All Markets' : 'Tüm Pazarlar'}
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {relations?.relatedMarkets?.map((mk, mIdx) => (
                  <li key={mIdx}>
                    <Link
                      to={`/${mk.slug}`}
                      className="text-[#595F69] hover:text-[#446CB5] transition-colors flex items-center justify-between p-2 rounded-lg hover:bg-[#F8FAFC]"
                    >
                      <span className="flex items-center gap-1.5">
                        <span>{mk.flag}</span>
                        <span>{isEn ? mk.titleEn : mk.title}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Families & Guides */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-[#16202E] flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#446CB5]" />
                  <span>{isEn ? 'Related Guides & Hubs' : 'İlgili Merkez & Rehberler'}</span>
                </h3>
                <Link to="/blog" className="text-[11px] font-bold text-[#446CB5] hover:underline">
                  {isEn ? 'Blog' : 'Rehber'}
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {relations?.relatedFamilies?.map((fam, fIdx) => (
                  <li key={`fam-${fIdx}`}>
                    <Link
                      to={fam.url}
                      className="text-[#446CB5] font-semibold hover:underline flex items-center justify-between p-2 rounded-lg bg-[#EEF3FB]/50"
                    >
                      <span>{isEn ? fam.titleEn : fam.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
                {relations?.relatedArticles?.map((art, aIdx) => (
                  <li key={`art-${aIdx}`}>
                    <Link
                      to={art.url}
                      className="text-[#595F69] hover:text-[#446CB5] transition-colors flex items-center justify-between p-2 rounded-lg hover:bg-[#F8FAFC]"
                    >
                      <span className="line-clamp-1">{isEn ? art.titleEn : art.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Consultation Booking Form */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#16202E] text-white p-8 sm:p-12 shadow-2xl border border-slate-700 space-y-8">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              {isEn ? 'Strategy & Consultation' : 'Strateji & Planlama'}
            </span>
            <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-bold text-white">
              {isEn ? `Schedule Your ${service.title} Strategy Session` : `${service.title} Görüşmesi Planlayın`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              {isEn 
                ? 'Let us map out target markets, scalable budgets, and multilingual ad architectures aligned with your clinic’s growth goals.'
                : 'Kliniğinizin büyüme hedeflerine uygun bütçelendirmeyi ve kampanya dağılımını birlikte belirleyelim.'}
            </p>
          </div>

          {formSubmitted ? (
            <div className="py-8 text-center space-y-4 bg-slate-900/60 rounded-2xl border border-emerald-500/40 p-6">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-white">
                {isEn ? 'Inquiry Received Successfully' : 'Başvurunuz Alındı'}
              </h3>
              <p className="text-xs text-slate-300">
                {isEn 
                  ? <>Our <strong>{service.title}</strong> strategist will reach out within 24 hours with your preliminary roadmap.</>
                  : <><strong>{service.title}</strong> koordinatörümüz 24 saat içinde sizinle ön değerlendirme linkini paylaşacaktır.</>}
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4 max-w-2xl mx-auto">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder={isEn ? 'Full Name *' : 'Adınız Soyadınız *'}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#60A5FA]"
                />
                <input
                  type="text"
                  required
                  placeholder={isEn ? 'Clinic / Organization Name *' : 'Kurum / Klinik Adı *'}
                  value={formData.clinicName}
                  onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#60A5FA]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  placeholder={isEn ? 'Business Email *' : 'İş E-postası *'}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#60A5FA]"
                />
                <input
                  type="tel"
                  required
                  placeholder={isEn ? 'Phone / WhatsApp *' : 'Telefon / WhatsApp *'}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#60A5FA]"
                />
              </div>

              <textarea
                rows={2}
                placeholder={isEn ? 'Priority target countries, treatments, or questions...' : 'Öncelikli hedef pazarlarınız veya sormak istedikleriniz...'}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#60A5FA]"
              ></textarea>

              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="serviceKvkk"
                  required
                  checked={formData.kvkk}
                  onChange={(e) => setFormData({ ...formData, kvkk: e.target.checked })}
                  className="mt-0.5 rounded-xl border-slate-600 text-[#446CB5] focus:ring-[#60A5FA] cursor-pointer"
                />
                <label htmlFor="serviceKvkk" className="text-[11px] text-slate-300 cursor-pointer">
                  {isEn 
                    ? 'I agree to the privacy policy and terms (No confidential patient medical data should be submitted).' 
                    : 'Aydınlatma metnini onaylıyorum (Hasta sağlık verisi paylaşılmamalıdır).'}
                </label>
              </div>

              <button
                type="submit"
                disabled={formLoading}
                className="w-full py-3.5 rounded-xl bg-[#446CB5] hover:bg-[#35558F] text-white text-xs font-bold shadow-lg shadow-[#446CB5]/30 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
              >
                {formLoading ? <span>{isEn ? 'Submitting...' : 'Gönderiliyor...'}</span> : (
                  <>
                    <span>{getServiceCtaLabel()}</span>
                    <Send className="w-4 h-4 text-white" />
                  </>
                )}
              </button>

            </form>
          )}

        </div>

        {/* 5. Next Service Navigator */}
        <div className="pt-8 border-t border-[#DDE2E8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={onBackToHome}
            className="text-xs font-semibold text-[#595F69] hover:text-[#446CB5] transition-colors cursor-pointer"
          >
            {isEn ? '← Back to Home & All Solutions' : '← Ana Sayfaya ve Tüm Çözümlere Dön'}
          </button>

          <button
            onClick={() => onSelectService(nextService.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#DDE2E8] hover:border-[#446CB5] text-xs font-bold text-[#222222] transition-colors cursor-pointer shadow-xs"
          >
            <span>{isEn ? 'Next Solution:' : 'Sıradaki Hizmet:'} {nextService.title}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#446CB5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
