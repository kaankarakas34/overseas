import React, { useRef, useState } from 'react';
import { 
  FileCheck, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Globe2,
  Building2
} from 'lucide-react';
import { SEOHead } from './SEOHead';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { JsonLdSchema } from './JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';

export const GetQuotePage: React.FC = () => {
  const { isEn } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    institution: '',
    phone: '',
    email: '',
    specialty: 'Diş Kliniği & İmplant',
    targetCountry: 'İngiltere (UK)',
    monthlyBudget: '100.000 TL – 250.000 TL',
    notes: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const submitting = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          clinicName: formData.institution,
          email: formData.email,
          phone: formData.phone,
          // The API only mails the fields it knows, so the rest travels in the message.
          targetCountries: formData.targetCountry,
          message: [
            `Branş: ${formData.specialty}`,
            `Aylık bütçe: ${formData.monthlyBudget}`,
            formData.notes && `Not: ${formData.notes}`
          ].filter(Boolean).join('\n'),
          formType: 'Teklif Al Formu',
          sourcePage: '/teklif-al',
          submittedAt: new Date().toISOString()
        })
      });
      if (!response.ok || (await response.json())?.success !== true) {
        throw new Error('Unconfirmed submission');
      }
    } catch {
      submitting.current = false;
      setStatus('error');
      return;
    }

    setStatus('success');
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'generate_lead', {
        event_category: 'Proposal',
        event_label: formData.specialty
      });
    }
  };

  return (
    <div className="om-page min-h-screen overflow-x-clip pt-32 pb-24 sm:pt-36">
      <ArcticBackdrop />
      <SEOHead
        title={isEn ? "Get Custom Proposal & Budget Analysis | Overseas Marketing" : "Sağlık Turizmi Reklam Teklifi Al | Overseas Marketing"}
        description={isEn
          ? "Request a customized healthcare marketing proposal: Estimated cost-per-lead, target market roadmap, and digital acquisition budget."
          : "Kliniğinize özel sağlık turizmi pazarlama teklifi alın: Tahmini lead başı maliyet (CPL), hedef ülke büyüme planı ve reklam bütçe simülasyonu."}
        canonicalUrl="https://www.overseas.marketing/teklif-al"
      />
      <JsonLdSchema type="home" customTitle="Teklif Al" customUrl="https://www.overseas.marketing/teklif-al" />

      <section className="mx-auto mb-12 w-full max-w-[960px] px-5 text-center sm:px-8">
        <div className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold text-om-blue">
          <FileCheck className="w-3.5 h-3.5" />
          <span>{isEn ? "Confidential Clinic Proposal" : "Kliniğe Özel Büyüme Teklifi"}</span>
        </div>
        <h1 className="mb-6 text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.07] text-om-navy text-balance">
          {isEn ? (
            <>Get a customized <span className="text-om-blue">patient acquisition proposal</span></>
          ) : (
            <>Kliniğinize özel <span className="text-om-blue">sağlık turizmi büyüme teklifi</span> alın</>
          )}
        </h1>
        <p className="mx-auto max-w-2xl text-[18px] leading-[1.6] text-om-muted sm:text-[20px]">
          {isEn
            ? "Tell us your specialty and target countries. We will analyze your competitors, calculate realistic CPL ranges, and propose a full-funnel strategy."
            : "Branşınızı ve hedef pazarınızı belirtin. Rakiplerinizi analiz edip hedef ülkedeki ortalama başvuru maliyetlerini (CPL) ve büyüme yol haritanızı 24 saatte iletelim."}
        </p>
      </section>

      <section className="mx-auto w-full max-w-[880px] px-5 sm:px-8">
        <div className="om-glass p-8 sm:p-12">
          {status === 'success' ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-om-arctic text-om-blue">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance">
                {isEn ? "Proposal Request Received!" : "Teklif Talebiniz Başarıyla Alındı!"}
              </h2>
              <p className="mx-auto max-w-lg text-[17px] leading-[1.6] text-om-muted">
                {isEn
                  ? "Our medical growth director will compile your market report, CPL benchmarks, and send your proposal to your email within 24 hours."
                  : "Strateji direktörümüz kliniğinizin hedef pazarına özel CPL tahminleri ve büyüme önerisini hazırlayarak 24 saat içinde sizinle paylaşacaktır."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "Full Name *" : "Adınız Soyadınız *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Ayşe Kaya"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "Clinic / Practice Name *" : "Klinik / Muayenehane Adı *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="İstanbul Dental Kliniği"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "WhatsApp / Phone *" : "Telefon / WhatsApp *"}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+90 532 000 00 00"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "Email Address *" : "E-posta Adresiniz *"}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="info@klinik.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "Clinical Specialty" : "Ana Tedavi Branşı"}
                  </label>
                  <select
                    value={formData.specialty}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  >
                    <option value="Diş Kliniği & İmplant">{isEn ? "Dental & Smile Design" : "Diş Kliniği & İmplant"}</option>
                    <option value="Saç Ekimi">{isEn ? "Hair Restoration" : "Saç Ekimi"}</option>
                    <option value="Plastik & Estetik Cerrahi">{isEn ? "Plastic & Cosmetic Surgery" : "Plastik & Estetik Cerrahi"}</option>
                    <option value="Obezite Cerrahisi">{isEn ? "Bariatric Surgery" : "Obezite Cerrahisi"}</option>
                    <option value="Göz Kliniği">{isEn ? "Eye Surgery / Laser" : "Göz Kliniği"}</option>
                    <option value="Tüp Bebek (IVF)">{isEn ? "IVF & Fertility" : "Tüp Bebek (IVF)"}</option>
                    <option value="A+ Genel Hastane">{isEn ? "Multi-Specialty Hospital" : "A+ Genel Hastane"}</option>
                    <option value="Hekim Muayenehanesi">{isEn ? "Private Physician Practice" : "Hekim Muayenehanesi"}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "Target Country" : "Hedef Pazar / Ülke"}
                  </label>
                  <select
                    value={formData.targetCountry}
                    onChange={(e) => setFormData({ ...formData, targetCountry: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  >
                    <option value="İngiltere (UK)">{isEn ? 'United Kingdom' : 'İngiltere (UK)'}</option>
                    <option value="Almanya (DACH)">{isEn ? 'Germany, Austria & Switzerland' : 'Almanya, Avusturya, İsviçre'}</option>
                    <option value="Fransa & Belçika">{isEn ? 'France & Belgium' : 'Fransa & Belçika'}</option>
                    <option value="Hollanda & Benelüks">{isEn ? 'Netherlands & Benelux' : 'Hollanda & Benelüks'}</option>
                    <option value="Körfez / Orta Doğu">{isEn ? 'Gulf / Middle East' : 'Körfez / Orta Doğu'}</option>
                    <option value="Çoklu Ülke">{isEn ? "Multiple Target Markets" : "Birden Fazla Ülke"}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                  {isEn ? "Estimated Monthly Advertising Budget" : "Öngörülen Aylık Reklam Bütçesi"}
                </label>
                <select
                  value={formData.monthlyBudget}
                  onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                >
                  <option value="50.000 TL – 100.000 TL">50.000 TL – 100.000 TL</option>
                  <option value="100.000 TL – 250.000 TL">100.000 TL – 250.000 TL</option>
                  <option value="250.000 TL – 500.000 TL">250.000 TL – 500.000 TL</option>
                  <option value="500.000 TL ve üzeri">500.000 TL ve üzeri (Kurumsal Ölçek)</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                  {isEn ? "Additional Goals or Requirements" : "Özel Hedefleriniz veya Notlarınız"}
                </label>
                <textarea
                  rows={3}
                  placeholder={isEn ? "Any specific surgeries or languages you want to prioritize..." : "Öne çıkarmak istediğiniz ameliyatlar, mevcut CRM yapınız veya sormak istedikleriniz..."}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                />
              </div>

              <div className="flex items-start gap-2 text-[15px] text-om-muted">
                <ShieldCheck className="w-4 h-4 text-om-blue shrink-0" />
                <span>{isEn ? "Your data is strictly confidential and protected under KVKK/GDPR." : "Verileriniz gizlilik sözleşmesi ve KVKK kapsamında korunur; 3. taraflarla paylaşılmaz."}</span>
              </div>

              {status === 'error' && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-[16px] text-red-700">
                  {isEn ? "We couldn’t confirm your request. Your details are still here. Please try again."
                    : "Talebinizin iletildiğini doğrulayamadık. Bilgileriniz formda duruyor. Lütfen tekrar deneyin."}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="om-btn om-btn-primary w-full cursor-pointer disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isEn ? "Generate My Custom Proposal" : "Teklif ve Bütçe Planını Gönder"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
