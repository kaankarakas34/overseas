import ukEvidence from '../data/ukMarketEvidence.json';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Phone, Send, CheckCircle2, Globe2, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MarketItem, MASTER_MARKETS } from '../data/masterPlanData';
import { MASTER_MARKETS_EN } from '../i18n/masterPlanData.en';
import { useLanguage } from '../context/LanguageContext';
import { sourcedTable } from '../data/sourcedTables.mjs';
import { ServiceSections } from './ServiceSections';
import { ArcticBackdrop } from './ui/arctic-backdrop';

interface MarketDetailPageProps {
  slug: string;
  onBackToHome: () => void;
  onSelectMarket: (slug: string) => void;
  onOpenConsultation: () => void;
}

export const MarketDetailPage: React.FC<MarketDetailPageProps> = ({
  slug,
  onBackToHome,
  onSelectMarket,
  onOpenConsultation
}) => {
  const { isEn } = useLanguage();
  const marketsList = isEn ? MASTER_MARKETS_EN : MASTER_MARKETS;
  const market: MarketItem = marketsList.find(m => m.slug === slug) || marketsList[0];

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

  const ukPlan = slug === 'ingiltere-saglik-turizmi-reklamlari' ? ukEvidence[isEn ? 'en' : 'tr'] : null;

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
          formType: `Market Form (${market.countryName || market.title})`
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
      {/* 1. HERO */}
      <section className="pt-32 pb-16 sm:pt-36 md:pb-20">

        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-om-muted">
              <Link to="/" className="inline-flex items-center gap-1 transition-colors hover:text-om-blue">
                <ArrowLeft className="w-3.5 h-3.5" /> {isEn ? 'Home' : 'Ana Sayfa'}
              </Link>
              <span className="text-om-muted">/</span>
              <Link to="/ulkeler" className="inline-flex items-center gap-1 transition-colors hover:text-om-blue">
                {isEn ? 'Target Markets' : 'Hedef Ülkeler'}
              </Link>
              <span className="text-om-muted">/</span>
              <span className="font-semibold text-om-navy">{market.countryName || market.title}</span>
            </nav>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-om-glacier bg-om-arctic px-4 py-1.5 text-[15px] font-semibold text-om-blue">
              <span className="text-base">{market.flagEmoji || '🌐'}</span> {market.countryName || market.title} {isEn ? 'Tailored Strategy' : 'Özel Stratejisi'}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-7">
              <h1 className="mb-6 text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.07] text-om-navy text-balance">
                {market.h1}
              </h1>
              <p className="mb-8 max-w-[62ch] text-[18px] leading-[1.6] text-om-muted sm:text-[20px]">
                {ukPlan ? ukPlan.plan : market.overview || market.lead}
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <button
                  onClick={onOpenConsultation}
                  className="om-btn om-btn-primary cursor-pointer"
                >
                  <Phone className="w-4 h-4" /> {isEn ? `Get ${market.countryName || 'Market'} Strategy` : `${market.countryName} Pazar Stratejisi Alın`}
                </button>
              </div>
            </div>

            {/* FORM */}
            <div className="om-glass p-6 sm:p-8 lg:col-span-5">
              <h3 className="mb-2 flex items-center gap-2 text-[22px] font-semibold leading-snug text-om-navy">
                <Globe2 className="w-5 h-5 text-om-blue" /> {market.countryName || market.title} {isEn ? 'Patient Analysis' : 'Hasta Analizi'}
              </h3>
              <p className="text-[15px] text-om-muted mb-6">
                {isEn ? `Let’s build your advertising plan for the ${market.countryName || 'target'} market.` : `${market.countryName} pazarı bütçenizi ve reklam planınızı oluşturalım.`}
              </p>

              {formSubmitted ? (
                <div className="rounded-xl border border-om-glacier bg-om-arctic p-6 text-center text-om-navy">
                  <CheckCircle2 className="w-12 h-12 text-om-blue mx-auto mb-3" />
                  <h4 className="font-semibold text-lg mb-1">{isEn ? 'Request Received!' : 'Talebiniz Alındı!'}</h4>
                  <p className="text-[15px]">{isEn ? 'Our target market strategist will get in touch with you.' : 'Ülke pazar uzmanımız sizinle iletişime geçecektir.'}</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[15px] font-semibold text-om-muted mb-1">{isEn ? 'Full Name' : 'Ad Soyad'}</label>
                    <input
                      type="text"
                      required
                      placeholder={isEn ? "Full Name" : "Ad Soyad"}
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
                      id="market-kvkk"
                      required
                      checked={formData.kvkk}
                      onChange={(e) => setFormData({ ...formData, kvkk: e.target.checked })}
                      className="mt-1 h-4 w-4 shrink-0 accent-om-blue"
                    />
                    <label htmlFor="market-kvkk" className="text-[14px] text-om-muted leading-snug">
                      {isEn ? 'I consent to data processing for consultation.' : 'KVKK Aydınlatma Metnini okudum, kabul ediyorum.'}
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="om-btn om-btn-primary w-full cursor-pointer disabled:opacity-50"
                  >
                    {formLoading ? (isEn ? 'Sending...' : 'Gönderiliyor...') : <>{isEn ? 'Get Market Analysis' : 'Pazar Analizi Al'} <Send className="w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PASSAGE-FIRST DIRECT ANSWER */}
      <section className="py-12 text-left">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          {ukPlan ? (
            <section id="uk-klinik-plani" className="om-glass space-y-5 p-6 text-[18px] leading-[1.6] text-om-muted sm:p-10">
              <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance">{ukPlan.heading}</h2>
              <p>{ukPlan.measure}</p><p>{ukPlan.evidence}</p>
              <ul className="list-disc pl-6">{ukEvidence.paths.map((path, i) => (
                <li key={path}><Link className="font-semibold text-om-blue underline underline-offset-4" to={path}>{ukPlan.labels[i]}</Link></li>
              ))}</ul>
              <Link className="font-semibold text-om-blue underline underline-offset-4" to={isEn ? '/saglik-turizmi-google-ads?lang=en' : '/saglik-turizmi-google-ads'}>{ukPlan.cta}</Link>
            </section>
          ) : <>
          <div className="om-glass mb-8 p-6 sm:p-10">
            <div className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-om-blue">
              <ShieldCheck className="w-3.5 h-3.5" /> {isEn ? 'Market Strategic Blueprint' : 'Pazar Odaklı Stratejik Çerçeve'}
            </div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-4">
              {isEn ? `How to Acquire Patients from ${market.countryName || market.title}` : `${market.countryName} Pazarından Nasıl Hasta Kazanılır?`}
            </h2>
            <p className="mb-4 max-w-[80ch] text-[18px] leading-[1.6] text-om-navy">
              <strong>{market.countryName || market.title} {isEn ? 'medical tourism marketing' : 'sağlık turizmi pazarlaması'}</strong>; {isEn
                ? 'The strategic process of driving foreign patient flow to Turkey by addressing local healthcare bottlenecks (long NHS/public waiting lists, high private treatment fees) with localized ad copy, surgeon credentials, and transparent package pricing.'
                : 'ilgili ülkedeki hastaların arama niyetlerine ve yerel sağlık sistemlerindeki darboğazlara (yüksek tedavi maliyetleri, bekleme süreleri) yanıt veren, yerelleştirilmiş reklam metinleri ve şeffaf paket fiyatlandırmalarıyla Türkiye\'ye hasta akışı sağlama sürecidir.'}
            </p>
            <p className="max-w-[80ch] text-[17px] leading-[1.6] text-om-muted">
              {isEn
                ? 'High-intent treatment searches are captured on Google Ads Search while Meta and Instagram video creatives build clinical trust and surgeon authority.'
                : 'Google Ads arama ağında yüksek niyetli tedavi sorguları hedeflenirken, Meta ve video kanallarında öncesi/sonrası ve hekim güveni işlenir.'}
            </p>
          </div>
          </>}
          <ServiceSections content={sourcedTable(slug, isEn)} />
        </div>
      </section>

      {/* 2. INSIGHTS */}
      {!ukPlan && market.insights && market.insights.length > 0 && (
        <section className="py-16 text-left">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-10 text-center">
              {isEn ? `Critical Patient Behavior in ${market.countryName || market.title}` : `${market.countryName} Pazarı Kritik Hasta Davranışları`}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {market.insights.map((ins, i) => (
                <div key={i} className="om-glass p-6">
                  <div className="w-8 h-8 rounded-lg bg-om-blue text-white flex items-center justify-center font-semibold text-[15px] mb-4">
                    {i + 1}
                  </div>
                  <p className="text-[16px] text-om-muted leading-relaxed">{ins}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. OTHER MARKETS */}
      <section className="py-16 text-left">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <h3 className="mb-6 flex items-center gap-2 text-[24px] font-semibold text-om-navy">
            {isEn ? 'Other Target Markets' : 'Diğer Hedef Pazarlarımız'}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {marketsList.filter(m => m.slug !== slug).map((m) => (
              <button
                key={m.slug}
                onClick={() => onSelectMarket(m.slug)}
                className="om-glass group cursor-pointer p-5 text-left transition-colors hover:border-om-blue"
              >
                <div className="text-2xl mb-2">{m.flagEmoji || '🌐'}</div>
                <div className="text-[16px] font-semibold text-om-navy group-hover:text-om-blue transition-colors flex items-center justify-between">
                  {m.countryName || m.title} <ArrowRight className="w-4 h-4 text-om-blue group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
