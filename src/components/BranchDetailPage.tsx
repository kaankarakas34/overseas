import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Globe2, 
  ShieldCheck, 
  Phone, 
  Send, 
  HelpCircle, 
  Stethoscope, 
  ChevronDown 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BranchItem, MASTER_BRANCHES } from '../data/masterPlanData';
import { MASTER_BRANCHES_EN } from '../i18n/masterPlanData.en';
import { branchFor } from '../i18n/extraBranches.en';
import { FACILITATOR_EN, FACILITATOR_TR } from '../data/facilitatorPage.mjs';
import { branchPage } from '../data/branchPages.mjs';
import { ServiceSections } from './ServiceSections';
import { useLanguage } from '../context/LanguageContext';
import { sourcedTable } from '../data/sourcedTables.mjs';
import { ArcticBackdrop } from './ui/arctic-backdrop';

interface BranchDetailPageProps {
  slug: string;
  onBackToHome: () => void;
  onSelectBranch: (slug: string) => void;
  onOpenConsultation: () => void;
}

export const BranchDetailPage: React.FC<BranchDetailPageProps> = ({
  slug,
  onBackToHome,
  onSelectBranch,
  onOpenConsultation
}) => {
  const { isEn } = useLanguage();
  const branchesList = isEn ? MASTER_BRANCHES_EN : MASTER_BRANCHES;
  const branch: BranchItem = branchFor(slug, isEn) || branchesList[0];
  const isFacilitator = slug === 'saglik-turizmi-araci-kurulus-pazarlama';

  const ownPage = isFacilitator ? (isEn ? FACILITATOR_EN : FACILITATOR_TR) : branchPage(slug, isEn);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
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
    setOpenFaqIndex(0);
    setFormSubmitted(false);
  }, [slug]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kvkk) {
      alert(isEn ? 'Please accept the privacy and data terms.' : 'Lütfen KVKK aydınlatma metnini onaylayınız.');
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
          formType: `Branch Form (${branch.title})`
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
      {/* 1. HERO SECTION */}
      <section className="pt-32 pb-16 sm:pt-36 md:pb-20">
        
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-om-muted">
              <Link to="/" className="inline-flex items-center gap-1 transition-colors hover:text-om-blue">
                <ArrowLeft className="w-3.5 h-3.5" /> {isEn ? 'Home' : 'Ana Sayfa'}
              </Link>
              <span className="text-om-muted">/</span>
              <Link to="/sektorler" className="inline-flex items-center gap-1 transition-colors hover:text-om-blue">
                {isEn ? 'Specialties' : 'Uzmanlık Alanları'}
              </Link>
              <span className="text-om-muted">/</span>
              <span className="font-semibold text-om-navy">{branch.title}</span>
            </nav>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-om-glacier bg-om-arctic px-4 py-1.5 text-[15px] font-semibold text-om-blue">
              <Sparkles className="w-3.5 h-3.5" /> {branch.heroBadge || branch.badge}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-7">
              <h1 className="mb-6 text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.07] text-om-navy text-balance">
                {branch.h1}
              </h1>
              <p className="mb-8 max-w-[62ch] text-[18px] leading-[1.6] text-om-muted sm:text-[20px]">
                {branch.overview || branch.lead}
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <button
                  onClick={onOpenConsultation}
                  className="om-btn om-btn-primary cursor-pointer"
                >
                  <Phone className="w-4 h-4" /> {isFacilitator ? (isEn ? 'Plan a Meeting' : 'Görüşme Planla') : isEn ? 'Get Strategy for Your Clinic' : 'Kliniğiniz İçin Strateji Alın'}
                </button>
              </div>
            </div>

            {/* QUICK FORM BOX */}
            <div className="om-glass p-6 sm:p-8 lg:col-span-5">
              <h3 className="mb-2 flex items-center gap-2 text-[22px] font-semibold leading-snug text-om-navy">
                <Stethoscope className="w-5 h-5 text-om-blue" /> {branch.title} {isEn ? 'Analysis' : 'Analizi'}
              </h3>
              <p className="text-[15px] text-om-muted mb-6">
                {isFacilitator
                  ? (isEn ? 'Tell us your target country and current process.' : 'Hedef ülkenizi ve bugünkü başvuru düzeninizi yazın.')
                  : isEn ? 'We will prepare a customized market growth proposal for your clinic.' : 'Hedef ülkeniz ve kliniğiniz için teklif ve strateji hazırlayalım.'}
              </p>

              {formSubmitted ? (
                <div className="rounded-xl border border-om-glacier bg-om-arctic p-6 text-center text-om-navy">
                  <CheckCircle2 className="w-12 h-12 text-om-blue mx-auto mb-3" />
                  <h4 className="font-semibold text-lg mb-1">{isEn ? 'Request Received!' : 'Talebiniz Alındı!'}</h4>
                  <p className="text-[15px]">{isEn ? 'Our medical marketing specialist will respond within 24 hours.' : 'Sağlık turizmi uzmanımız 24 saat içinde dönüş yapacaktır.'}</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? 'Full Name' : 'Ad Soyad'}</label>
                    <input
                      type="text"
                      required
                      placeholder={isEn ? "Dr. John Doe" : "Dr. Ahmet Yılmaz"}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? (isFacilitator ? 'Company Name' : 'Clinic / Hospital Name') : isFacilitator ? 'Kurum Adı' : 'Klinik / Kurum Adı'}</label>
                    <input
                      type="text"
                      required
                      placeholder={isFacilitator ? (isEn ? 'Company Name' : 'Kurum Adı') : isEn ? 'Clinic Name' : 'Klinik Adı'}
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
                      id="branch-kvkk"
                      required
                      checked={formData.kvkk}
                      onChange={(e) => setFormData({ ...formData, kvkk: e.target.checked })}
                      className="mt-1 h-4 w-4 shrink-0 accent-om-blue"
                    />
                    <label htmlFor="branch-kvkk" className="text-[14px] text-om-muted leading-snug">
                      {isEn ? 'I consent to data processing for consultation purposes.' : 'KVKK Aydınlatma Metnini okudum, kabul ediyorum.'}
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="om-btn om-btn-primary w-full cursor-pointer disabled:opacity-50"
                  >
                    {formLoading ? (isEn ? 'Sending...' : 'Gönderiliyor...') : <>{isEn ? 'Request Free Strategy' : 'Ücretsiz Strateji İste'} <Send className="w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PASSAGE-FIRST DIRECT ANSWER */}
      {ownPage ? (
        <section className="py-12">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
            <ServiceSections content={ownPage} onOpenConsultation={onOpenConsultation} />
          </div>
        </section>
      ) : (
      <section className="py-12 text-left">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="om-glass mb-8 p-6 sm:p-10">
            <div className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-om-blue">
              <ShieldCheck className="w-3.5 h-3.5" /> {isEn ? 'Strategic Blueprint & Definition' : 'Doğrudan Tanım & Stratejik Çerçeve'}
            </div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-4">
              {isEn ? `How We Acquire Foreign Patients for ${branch.title}` : `${branch.title} Nedir ve Kliniğinize Nasıl Yabancı Hasta Kazandırır?`}
            </h2>
            <p className="mb-4 max-w-[80ch] text-[18px] leading-[1.6] text-om-navy">
              <strong>{branch.title}</strong>: {isEn
                ? 'An integrated patient acquisition model connecting specialized clinics and surgeons with patients in the UK, DACH, and European markets through Google Ads, Meta video funnels, Generative Engine Optimization (GEO), and high-conversion multilingual landing pages.'
                : 'ilgili tıbbi alanda uzmanlaşmış hekim ve kliniklerin hedef ülkelerdeki (Birleşik Krallık, DACH bölgesi ve Avrupa) potansiyel hastalara Google Ads, Meta ve yapay zekâ aramalarında (GEO) doğrudan ulaşmasını sağlayan, çok dilli açılış sayfaları ve WhatsApp otomasyonuyla hasta randevusuna dönüştüren entegre büyüme modelidir.'}
            </p>
            <p className="max-w-[80ch] text-[17px] leading-[1.6] text-om-muted">
              {isEn
                ? 'Rather than running generic ads, we construct campaigns reflecting surgical pricing nuances, surgeon E-E-A-T credentials, case study transparency, and foreign patient psychology.'
                : 'Yalnızca genel reklam kampanyaları yürütmek yerine; ilgili operasyonun fiyat algısı, cerrahın E-E-A-T otoritesi, vaka şeffaflığı ve hasta psikolojisine uygun dil ve görsel stratejileri inşa edilir.'}
            </p>
          </div>
          <ServiceSections content={sourcedTable(isEn)} />
        </div>
      </section>
      )}

      {/* 2. HIGHLIGHTS SECTION */}
      {branch.highlights && branch.highlights.length > 0 && (
        <section className="py-16 text-left">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-4">
                {isEn ? `What We Deliver for ${branch.title}` : `${branch.title} İçin Neler Sunuyoruz?`}
              </h2>
              <p className="text-om-muted">
                {isEn ? 'Proven acquisition pillars we deploy to attract high-intent international candidates to your clinic.' : 'Bu branşta arama yapan hastaları kliniğinize çekmek için uyguladığımız özel büyüme adımları.'}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {branch.highlights.map((item, idx) => (
                <div key={idx} className="om-glass p-6">
                  <div className="w-10 h-10 rounded-xl bg-om-blue/10 text-om-blue flex items-center justify-center font-semibold mb-4">
                    0{idx + 1}
                  </div>
                  <p className="text-[16px] font-medium text-om-navy leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. KEYWORDS & COVERAGE CLUSTER */}
      {branch.keywordsCovered && branch.keywordsCovered.length > 0 && (
        <section className="py-16 text-left">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
            <h3 className="mb-6 flex items-center gap-2 text-[24px] font-semibold text-om-navy">
              <Globe2 className="w-5 h-5 text-om-blue" /> {isEn ? 'Targeted Patient Search Intents' : `${branch.title} Hedeflenen Arama Niyetleri`}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {branch.keywordsCovered.map((kw, i) => (
                <span key={i} className="rounded-full border border-om-border bg-om-arctic/70 px-4 py-2 text-[15px] font-medium text-om-muted">
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. OTHER BRANCHES SELECTOR */}
      <section className="py-16 text-left">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <h3 className="mb-6 flex items-center gap-2 text-[24px] font-semibold text-om-navy">
            {isEn ? 'Explore Other Specialty Solutions' : 'Diğer Branş Çözümlerimizi İnceleyin'}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {branchesList.filter(b => b.slug !== slug).map((b) => (
              <button
                key={b.slug}
                onClick={() => onSelectBranch(b.slug)}
                className="om-glass group cursor-pointer p-5 text-left transition-colors hover:border-om-blue"
              >
                <div className="text-[15px] font-semibold text-om-blue mb-1">{b.heroBadge || b.badge}</div>
                <div className="text-[16px] font-semibold text-om-navy group-hover:text-om-blue transition-colors flex items-center justify-between">
                  {b.title} <ArrowRight className="w-4 h-4 text-om-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      {branch.faq && branch.faq.length > 0 && (
        <section className="py-16 text-left">
          <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8">
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-10 flex items-center justify-center gap-3 text-center">
              <HelpCircle className="w-6 h-6 text-om-blue" /> {isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}
            </h2>
            <div className="space-y-4">
              {branch.faq.map((f, index) => (
                <div key={index} className="om-glass overflow-hidden">
                  <button
                    type="button" aria-expanded={openFaqIndex === index} onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left text-[17px] font-semibold text-om-navy sm:px-6"
                  >
                    <span>{f.q}</span>
                    <ChevronDown className={`w-4 h-4 text-om-blue transition-transform ${openFaqIndex === index ? 'rotate-180 text-om-blue' : ''}`} />
                  </button>
                  <div hidden={openFaqIndex !== index} className="px-5 pb-5 text-[17px] leading-[1.6] text-om-muted sm:px-6">
                    {f.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
