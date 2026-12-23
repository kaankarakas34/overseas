import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Phone, Send, CheckCircle2, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CityItem, MASTER_CITIES } from '../data/masterPlanData';
import { MASTER_CITIES_EN } from '../i18n/masterPlanData.en';
import { useLanguage } from '../context/LanguageContext';
import { BenchmarkTable } from './BenchmarkTable';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { SheenPillButton } from './ui/sheen-pill-button';

interface CityDetailPageProps {
  slug: string;
  onBackToHome: () => void;
  onSelectCity: (slug: string) => void;
  onOpenConsultation: () => void;
}

export const CityDetailPage: React.FC<CityDetailPageProps> = ({
  slug,
  onBackToHome,
  onSelectCity,
  onOpenConsultation
}) => {
  const { isEn } = useLanguage();
  const citiesList = isEn ? MASTER_CITIES_EN : MASTER_CITIES;
  const city: CityItem = citiesList.find(c => c.slug === slug) || citiesList[0];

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setFormSubmitted(false);
  }, [slug]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kvkk) {
      alert(isEn ? 'Please accept the privacy terms.' : 'Lütfen KVKK aydınlatma metnini onaylayınız.');
      return;
    }
    setFormLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          clinicName: formData.clinicName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          formType: `City Form (${city.cityName})`
        })
      });
      const data = await response.json();
      if (data.success) {
        setFormSubmitted(true);
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } else {
        alert(data.error || (isEn ? 'An error occurred.' : 'Gönderim sırasında hata oluştu.'));
      }
    } catch {
      alert(isEn ? 'Connection error occurred.' : 'Gönderim sırasında bağlantı hatası oluştu.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="om-page w-full overflow-x-clip pb-12">
      <ArcticBackdrop />
      {/* HERO */}
      <section className="pt-32 pb-16 sm:pt-36 md:pb-20">

        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <SheenPillButton
              onClick={onBackToHome}
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> {isEn ? 'Back to Home' : 'Ana Sayfaya Dön'}
            </SheenPillButton>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-om-glacier bg-om-arctic px-4 py-1.5 text-[15px] font-semibold text-om-blue">
              <MapPin className="w-3.5 h-3.5" /> {city.cityName} {isEn ? 'Location Strategy' : 'Lokasyon Analizi'}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-7">
              <h1 className="mb-6 text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.07] text-om-navy text-balance">
                {city.h1}
              </h1>
              <p className="mb-8 max-w-[62ch] text-[18px] leading-[1.6] text-om-muted sm:text-[20px]">
                {city.overview || city.lead}
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <button
                  onClick={onOpenConsultation}
                  className="om-btn om-btn-primary cursor-pointer"
                >
                  <Phone className="w-4 h-4" /> {isEn ? `Contact for ${city.cityName} Clinics` : `${city.cityName} Klinikleri İçin İletişim`}
                </button>
              </div>
            </div>

            {/* FORM */}
            <div className="om-glass p-6 sm:p-8 lg:col-span-5">
              <h3 className="mb-2 flex items-center gap-2 text-[22px] font-semibold leading-snug text-om-navy">
                <MapPin className="w-5 h-5 text-om-blue" /> {city.cityName} {isEn ? 'Consulting' : 'Danışmanlığı'}
              </h3>
              <p className="text-[15px] text-om-muted mb-6">
                {isEn ? `Let’s design your health tourism strategy tailored to ${city.cityName}.` : `${city.cityName} lokal sağlık turizmi stratejinizi oluşturalım.`}
              </p>

              {formSubmitted ? (
                <div className="rounded-xl border border-om-glacier bg-om-arctic p-6 text-center text-om-navy">
                  <CheckCircle2 className="w-12 h-12 text-om-blue mx-auto mb-3" />
                  <h4 className="font-semibold text-lg mb-1">{isEn ? 'Request Received!' : 'Talebiniz Alındı!'}</h4>
                  <p className="text-[15px]">{isEn ? 'Our specialist will contact you shortly.' : 'Uzmanımız en kısa sürede sizinle iletişime geçecektir.'}</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? 'Full Name' : 'Ad Soyad'}</label>
                    <input
                      type="text"
                      required
                      placeholder={isEn ? "Dr. Full Name" : "Ad Soyad"}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? 'Clinic Name' : 'Klinik Adı'}</label>
                    <input
                      type="text"
                      required
                      placeholder={isEn ? "Clinic Name" : "Klinik Adı"}
                      value={formData.clinicName}
                      onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                      className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? 'Email' : 'E-Posta'}</label>
                      <input
                        type="email"
                        required
                        placeholder="doctor@clinic.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? 'Phone' : 'Telefon'}</label>
                      <input
                        type="tel"
                        required
                        placeholder="+44 7000 ..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                      />
                    </div>
                  </div>
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="city-kvkk"
                      required
                      checked={formData.kvkk}
                      onChange={(e) => setFormData({ ...formData, kvkk: e.target.checked })}
                      className="mt-1 h-4 w-4 shrink-0 accent-om-blue"
                    />
                    <label htmlFor="city-kvkk" className="text-[14px] text-om-muted leading-snug">
                      {isEn ? 'I consent to data processing for consulting.' : 'KVKK Aydınlatma Metnini okudum, kabul ediyorum.'}
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="om-btn om-btn-primary w-full cursor-pointer disabled:opacity-50"
                  >
                    {formLoading ? (isEn ? 'Sending...' : 'Gönderiliyor...') : <>{isEn ? 'Get City Strategy' : 'Şehir Stratejisi Al'} <Send className="w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PASSAGE-FIRST DIRECT ANSWER & BENCHMARK TABLE */}
      <section className="py-12 text-left">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="om-glass mb-8 p-6 sm:p-10">
            <div className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-om-blue">
              <ShieldCheck className="w-3.5 h-3.5" /> {isEn ? 'Regional Healthcare Ecosystem Framework' : 'Şehir ve Bölgesel Ekosistem Çerçevesi'}
            </div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-4">
              {isEn ? `What Does a Medical Tourism Agency in ${city.cityName} Do?` : `${city.cityName} Sağlık Turizmi Reklam Ajansı Ne Yapar?`}
            </h2>
            <p className="mb-4 max-w-[80ch] text-[18px] leading-[1.6] text-om-navy">
              <strong>{city.cityName} {isEn ? 'medical tourism advertising agency' : 'sağlık turizmi reklam ajansı'}</strong>; {isEn
                ? `A specialized partner integrating local destination assets (international flight connections, hotel recovery partnerships, academic surgical faculty) into high-performance digital marketing campaigns (Google Ads, Meta, SEO, and GEO) to drive foreign patient revenue.`
                : `${city.cityName} merkezli klinik ve hastanelerin uluslararası hasta potansiyelini artırmak amacıyla yerel avantajları (uçuş hatları, otel iş birlikleri, cerrahi kadrolar) dijital pazarlama kampanyalarına (Google Ads, Meta, SEO ve GEO) entegre eden uzman kuruluştur.`}
            </p>
            <p className="max-w-[80ch] text-[17px] leading-[1.6] text-om-muted">
              {isEn
                ? 'We optimize cost-per-acquisition in competitive regional environments and orchestrate the patient follow-up pipeline until airport arrival.'
                : 'Yoğun yerel rekabet ortamında tıklama başı maliyetleri optimize eder ve gelen hastaların kliniğe transferine kadar olan iletişim zincirini yapılandırır.'}
            </p>
          </div>

          {/* Benchmark Table */}
          <BenchmarkTable type="city" slug={slug} title={city.cityName} />
        </div>
      </section>

      {/* ADVANTAGES */}
      {city.localAdvantages && city.localAdvantages.length > 0 && (
        <section className="py-16 text-left">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-10 text-center">
              {isEn ? `${city.cityName} Regional Digital Advantages` : `${city.cityName} Şehri Yerel Dijital Avantajları`}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {city.localAdvantages.map((adv, idx) => (
                <div key={idx} className="om-glass flex items-start gap-4 p-6">
                  <div className="w-8 h-8 rounded-lg bg-om-blue/10 text-om-blue flex items-center justify-center font-semibold text-[15px] shrink-0">
                    0{idx + 1}
                  </div>
                  <p className="text-[16px] text-om-muted leading-relaxed pt-1">{adv}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ANTALYA DEDICATED CLINIC GROWTH ARCHITECTURE */}
      {slug === 'antalya-saglik-turizmi-reklam-ajansi' && (
        <section className="py-16 text-left">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 space-y-12">
            <div>
              <div className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-om-blue">
                <Sparkles className="w-3.5 h-3.5" /> {isEn ? 'Antalya Market Strategy' : 'Antalya Sağlık Turizmi Ajansı Özel Stratejisi'}
              </div>
              <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-4">
                {isEn ? 'Antalya Dental & Aesthetics Patient Acquisition Architecture' : 'Antalya Diş ve Estetik Klinikleri İçin Uluslararası Büyüme Modeli'}
              </h2>
              <p className="text-om-muted leading-relaxed max-w-4xl text-[17px]">
                {isEn
                  ? 'Overseas Marketing provides performance advertising, international SEO, GEO, and WhatsApp CRM systems for authorized clinics in Antalya. We are a marketing and technology agency, not a medical provider or travel agency.'
                  : 'Overseas Marketing; Antalya’daki yetkili diş klinikleri, estetik merkezleri ve hekimler için çok dilli Google Ads, Meta video kampanyaları, uluslararası SEO, GEO (AI arama motoru görünürlüğü) ve WhatsApp CRM sistemleri kurar. Kuruluşumuz bir sağlık tesisi veya seyahat acentesi değildir; büyüme ve pazarlama teknolojisi danışmanlığı sunar.'}
              </p>
            </div>

            {/* SCENARIOS: DENTAL & AESTHETICS */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="om-glass p-8">
                <h3 className="text-xl font-semibold text-om-navy mb-3">
                  {isEn ? 'Dental Tourism Scenario: UK & European Patients' : '1. Dental Turizm Senaryosu: İngiltere ve Avrupa Hastası'}
                </h3>
                <p className="text-[16px] text-om-muted leading-relaxed mb-4">
                  Antalya, İngiltere pazarından implant, All-on-4, All-on-6 ve zirkonyum kaplama arayan hastalar için bir numaralı destinasyondur. Direkt uçuş hatlarının sunduğu avantajla, tatil ve tedaviyi birleştiren yüksek niyetli Google Arama Ağı kampanyaları kurguluyoruz.
                </p>
                <ul className="space-y-3 text-[16px] text-om-muted">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 text-om-blue" /> İngiltere NHS bekleme sürelerine alternatif şeffaf tedavi adımları</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 text-om-blue" /> Kullanılan implant markalarının (Straumann, Nobel vb.) açık sunumu</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 text-om-blue" /> Röntgen ve tedavi planının 5 dakikada incelendiği WhatsApp CRM</li>
                </ul>
              </div>

              <div className="om-glass p-8">
                <h3 className="text-xl font-semibold text-om-navy mb-3">
                  {isEn ? 'Aesthetics & Hair Transplant Scenario: DACH & Gulf' : '2. Estetik Cerrahi ve Saç Ekimi: DACH ve Körfez Pazarı'}
                </h3>
                <p className="text-[16px] text-om-muted leading-relaxed mb-4">
                  Rinoplasti, liposuction, meme estetiği ve Safir FUE / DHI saç ekimi operasyonlarında hekimin E-E-A-T cerrahi otoritesi ve vaka güveni öne çıkarılır. 12 Kasım 2025 tanıtım mevzuatına uygun olarak fiyat manipülasyonundan uzak, kanıta dayalı bilgilendirme yapılır.
                </p>
                <ul className="space-y-3 text-[16px] text-om-muted">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 text-om-blue" /> Tescilli uzman hekim kimliği ve cerrahi geçmişin ön plana çıkarılması</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 text-om-blue" /> İyileşme süreci ve otel istirahat konseptinin detaylı anlatımı</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 text-om-blue" /> HealthTürkiye portalı yetki tescili ile güven inşası</li>
                </ul>
              </div>
            </div>

            {/* AGENCY VS INTERMEDIARY DISTINCTION & REGULATORY NOTICE */}
            <div className="p-6 rounded-2xl bg-om-arctic border border-om-glacier text-om-navy text-[16px] leading-relaxed">
              <h4 className="font-semibold text-base mb-2">Antalya'da Ajans ve Aracı Kuruluş (Acente) Ayrımı:</h4>
              <p>
                Overseas Marketing, sağlık turizmi yapan yetkili kliniklere ve aracı kuruluşlara dijital pazarlama danışmanlığı verir. Şirketimiz sağlık turizmi yetki belgesi vermez veya satmaz; seyahat acentesi gibi komisyonla hasta transferi yapmaz. Sağlık tesislerinin HealthTürkiye tescilini ve yetki belgelerini doğrulayarak yalnızca mevzuata uygun uluslararası tanıtım yürütürüz.
              </p>
            </div>

            {/* INTERNAL LINKS TO RELEVANT GUIDES */}
            <div className="pt-6 border-t border-om-border">
              <h4 className="font-semibold text-base text-om-navy mb-4">Antalya ve Büyüme Ekosistemi İlgili Rehberler:</h4>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-[15px] font-semibold">
                <Link to="/antalya-saglik-turizmi" className="block rounded-xl border border-om-border bg-om-arctic/60 px-5 py-3 text-[16px] transition-colors hover:border-om-blue hover:text-om-blue">
                  Antalya Sağlık Turizmi Ekosistemi →
                </Link>
                <Link to="/antalya-saglik-turizmi/acentalari" className="block rounded-xl border border-om-border bg-om-arctic/60 px-5 py-3 text-[16px] transition-colors hover:border-om-blue hover:text-om-blue">
                  Antalya Yetkili Acentalar Listesi →
                </Link>
                <Link to="/blog/antalya-saglik-turizmi-danismanligi" className="block rounded-xl border border-om-border bg-om-arctic/60 px-5 py-3 text-[16px] transition-colors hover:border-om-blue hover:text-om-blue">
                  Antalya Sağlık Turizmi Danışmanlığı →
                </Link>
                <Link to="/blog/antalya-saglik-turizmi-web-sitesi" className="block rounded-xl border border-om-border bg-om-arctic/60 px-5 py-3 text-[16px] transition-colors hover:border-om-blue hover:text-om-blue">
                  Antalya Klinik Web Tasarımı & SEO →
                </Link>
                <Link to="/hizmetler/performans-pazarlama" className="block rounded-xl border border-om-border bg-om-arctic/60 px-5 py-3 text-[16px] transition-colors hover:border-om-blue hover:text-om-blue">
                  Sağlık Turizmi Performans Pazarlama →
                </Link>
                <Link to="/hizmetler/geo-generative-engine-optimization" className="block rounded-xl border border-om-border bg-om-arctic/60 px-5 py-3 text-[16px] transition-colors hover:border-om-blue hover:text-om-blue">
                  Generative Engine Optimization (GEO) →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* OTHER CITIES */}
      <section className="py-16 text-left">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <h3 className="mb-6 flex items-center gap-2 text-[24px] font-semibold text-om-navy">
            {isEn ? 'Other City Service Hubs' : 'Diğer Şehir Hizmet Alanlarımız'}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {citiesList.filter(c => c.slug !== slug).map((c) => (
              <button
                key={c.slug}
                onClick={() => onSelectCity(c.slug)}
                className="om-glass group cursor-pointer p-5 text-left transition-colors hover:border-om-blue"
              >
                <div className="text-[15px] font-semibold text-om-blue mb-1">{isEn ? 'City Hub' : 'Şehir Odaklı'}</div>
                <div className="text-[16px] font-semibold text-om-navy group-hover:text-om-blue transition-colors flex items-center justify-between">
                  {c.cityName} <ArrowRight className="w-4 h-4 text-om-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
