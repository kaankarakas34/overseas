import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { SEOHead } from './SEOHead';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { JsonLdSchema } from './JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';
import { sendLead } from '../lib/sendLead';
import { FormError } from './ui/form-error';

export const ContactPage: React.FC = () => {
  const { isEn } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    institution: '',
    email: '',
    phone: '',
    serviceNeed: 'Performans Pazarlama & Reklam',
    targetMarket: 'İngiltere (UK)',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await sendLead({
        fullName: formData.fullName,
        clinicName: formData.institution,
        email: formData.email,
        phone: formData.phone,
        selectedServices: [formData.serviceNeed],
        targetCountries: formData.targetMarket,
        message: formData.message,
        formType: 'İletişim Sayfası Formu',
        sourcePage: '/iletisim'
      });

      setStatus('success');
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'Contact',
          event_label: formData.serviceNeed
        });
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="om-page min-h-screen overflow-x-clip pt-32 pb-24 sm:pt-36">
      <ArcticBackdrop />
      <SEOHead
        title={isEn ? "Contact Overseas Marketing | Health Tourism Advertising Agency" : "İletişim | Overseas Marketing Sağlık Turizmi Reklam Ajansı"}
        description={isEn
          ? "Contact Overseas Marketing: Schedule a strategic discovery call, get our agency address, phone, and WhatsApp contact lines."
          : "Overseas Marketing ile iletişime geçin: Sağlık turizmi strateji toplantısı planlayın, ajans telefon, e-posta, WhatsApp ve adres bilgileri."}
        canonicalUrl="https://www.overseas.marketing/iletisim"
      />
      <JsonLdSchema type="home" customTitle="İletişim" customUrl="https://www.overseas.marketing/iletisim" />

      {/* Header */}
      <section className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 mb-14">
        <div className="mb-3 inline-flex items-center gap-2 text-[15px] font-semibold text-om-blue">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{isEn ? "Direct Communication" : "Doğrudan İletişim"}</span>
        </div>
        <h1 className="mb-6 text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.07] text-om-navy text-balance max-w-4xl">
          {isEn ? (
            <>Let's discuss your clinic's <span className="text-om-blue">cross-border patient pipeline</span>.</>
          ) : (
            <>Kliniğinizin büyüme hedeflerini <span className="text-om-blue">birlikte planlayalım</span>.</>
          )}
        </h1>
        <p className="max-w-3xl text-[18px] leading-[1.6] text-om-muted sm:text-[20px]">
          {isEn
            ? "Whether you need a full patient acquisition audit, Google & Meta Ads restructuring, or custom CRM setup, our healthcare marketing directors are ready to connect."
            : "Sağlık turizmi reklam yönetimi, çok dilli web sitesi, medikal CRM veya yapay zekâ entegrasyonu ihtiyaçlarınız için doğrudan uzman ekibimize ulaşın."}
        </p>
      </section>

      {/* Main Grid: Form + Info Cards */}
      <section className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Form Column (7 Cols) */}
          <div className="om-glass p-6 sm:p-10 lg:col-span-7">
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance mb-3">
              {isEn ? "Request a Strategic Growth Meeting" : "Strateji Toplantısı Talep Edin"}
            </h2>
            <p className="text-[16px] text-om-muted mb-8">
              {isEn ? "Fill out this brief form; our team will review your clinic and respond within 24 hours." : "Formu doldurduktan sonra 24 saat içinde kliniğinizin hedef pazar analiziyle dönüş sağlıyoruz."}
            </p>

            {status === 'success' ? (
              <div className="space-y-4 py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-om-arctic text-om-blue">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] text-om-navy text-balance">
                  {isEn ? "Thank you! Your request is received." : "Talebiniz Alındı!"}
                </h3>
                <p className="mx-auto max-w-lg text-[17px] leading-[1.6] text-om-muted">
                  {isEn
                    ? "Our healthcare marketing directors are reviewing your clinic profile and will contact you promptly."
                    : "Uzmanlarımız kliniğinizi inceleyerek en kısa sürede telefon veya e-posta yoluyla sizinle iletişime geçecektir."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                      {isEn ? "Full Name *" : "Adınız Soyadınız *"}
                    </label>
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
                    <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                      {isEn ? "Clinic / Hospital Name *" : "Kurum / Klinik Adı *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isEn ? "Acme Dental Clinic" : "Örnek Diş Kliniği"}
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                  <div>
                    <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                      {isEn ? "Phone / WhatsApp *" : "Telefon / WhatsApp *"}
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                      {isEn ? "Primary Service Need" : "Hizmet İhtiyacı"}
                    </label>
                    <select
                      value={formData.serviceNeed}
                      onChange={(e) => setFormData({ ...formData, serviceNeed: e.target.value })}
                      className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                    >
                      <option value="Performans Pazarlama & Reklam">{isEn ? "Paid Performance Advertising" : "Performans Pazarlama & Reklam"}</option>
                      <option value="Uluslararası SEO & GEO">{isEn ? "International SEO & GEO" : "Uluslararası SEO & GEO"}</option>
                      <option value="Dönüşüm Odaklı Web / Landing Page">{isEn ? "Medical Website & Landing Page" : "Dönüşüm Odaklı Web / Landing Page"}</option>
                      <option value="Sağlık Turizmi CRM & AI">{isEn ? "Medical CRM & AI Automation" : "Sağlık Turizmi CRM & AI"}</option>
                      <option value="Doktor Marka Yönetimi">{isEn ? "Doctor Brand Management" : "Doktor Marka Yönetimi"}</option>
                      <option value="Uçtan Uca Büyüme Danışmanlığı">{isEn ? "Full 360° Growth Consulting" : "Uçtan Uca Büyüme Danışmanlığı"}</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                      {isEn ? "Primary Target Country" : "Öncelikli Hedef Pazar"}
                    </label>
                    <select
                      value={formData.targetMarket}
                      onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                      className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                    >
                      <option value="İngiltere (UK)">{isEn ? 'UK & Ireland' : 'İngiltere (UK & Ireland)'}</option>
                      <option value="Almanya (DACH)">{isEn ? 'Germany, Austria & Switzerland' : 'Almanya (Almanya, Avusturya, İsviçre)'}</option>
                      <option value="Fransa">{isEn ? 'France & Belgium' : 'Fransa & Belçika'}</option>
                      <option value="Hollanda">{isEn ? 'Netherlands & Benelux' : 'Hollanda & Benelüks'}</option>
                      <option value="Körfez / Orta Doğu">{isEn ? 'Gulf / Middle East (UAE, Saudi Arabia)' : 'Körfez / Orta Doğu (BAE, Suudi vb.)'}</option>
                      <option value="Diğer">{isEn ? "Other International" : "Diğer Ülkeler"}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-[15px] font-semibold text-om-navy">
                    {isEn ? "Short Project Message" : "Kısa Mesajınız / Notunuz"}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={isEn ? "Describe your current monthly lead volume or growth targets..." : "Kliniğinizin mevcut reklam durumu, branşları veya hedefleri hakkında kısa bilgi verin..."}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                  />
                </div>

                <div className="flex items-start gap-2 text-[15px] text-om-muted">
                  <ShieldCheck className="w-4 h-4 text-om-blue shrink-0" />
                  <span>{isEn ? "Protected under strict medical confidentiality & KVKK standards." : "Verileriniz KVKK standartları ve gizlilik ilkeleriyle korunmaktadır."}</span>
                </div>

                {status === 'error' && <FormError />}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="om-btn om-btn-primary w-full cursor-pointer disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{isEn ? "Submit Strategy Request" : "Strateji Toplantısı Talep Et"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="om-glass p-8 space-y-6">
              <h3 className="text-xl font-semibold text-om-navy">
                {isEn ? "Overseas Marketing Agency Office" : "Overseas Marketing Ajans Bilgileri"}
              </h3>

              <div className="space-y-5 text-[17px]">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-om-arctic text-om-blue">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[15px] text-om-muted">{isEn ? "Direct Phone / WhatsApp" : "Telefon & WhatsApp"}</div>
                    <a href="tel:+905363197697" className="font-semibold text-om-navy hover:text-om-blue">
                      0536 319 76 97
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-om-arctic text-om-blue">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[15px] text-om-muted">{isEn ? "Email" : "E-posta"}</div>
                    <a href="mailto:info@overseas.marketing" className="font-semibold text-om-navy hover:text-om-blue">
                      info@overseas.marketing
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-om-arctic text-om-blue">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[15px] text-om-muted">{isEn ? "Location" : "Adres"}</div>
                    <div className="font-medium text-om-navy">
                      Çeliktepe Mah. İsmet İnönü Cd. No:11/501, 34413 Kağıthane / İstanbul
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-om-arctic text-om-blue">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[15px] text-om-muted">{isEn ? "Hours" : "Çalışma Saatleri"}</div>
                    <div className="font-medium text-om-navy">
                      {isEn ? 'Monday – Friday: 09:00 – 19:00 (AI intake for international patients runs 24/7)' : 'Pazartesi – Cuma: 09:00 – 19:00 (Yabancı Hasta AI Karşılama 7/24 Aktiftir)'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action Box */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-om-glacier bg-om-arctic p-6 sm:p-8">
              <div>
                <h4 className="font-semibold text-om-navy text-[17px]">
                  {isEn ? "Prefer instant WhatsApp chat?" : "WhatsApp ile anında görüşün"}
                </h4>
                <p className="text-[15px] text-om-muted mt-0.5">
                  {isEn ? "Direct line with our healthcare directors" : "Strateji direktörümüzle doğrudan yazışın"}
                </p>
              </div>
              <a
                href="https://wa.me/905363197697?text=Merhaba,%20sa%C4%9Fl%C4%B1k%20turizmi%20reklam%20ve%20b%C3%BCy%C3%BCme%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="om-btn shrink-0 bg-emerald-700 text-white hover:bg-emerald-800"
              >
                <span>WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
