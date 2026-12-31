import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Sparkles,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import { sendLead } from '../lib/sendLead';
import { useLocation } from 'react-router-dom';
import { isUkPath } from '../data/ukSchemas.mjs';

// İngiltere'deki klinik Türkiye'nin yetki belgesini ve hedef ülkeyi seçmez; kendi branşını ve sterlin bütçesini yazar.
const UK_SPECIALTIES = ['Private clinic, several specialties', 'Dental practice', 'Cosmetic surgery or aesthetics', 'Hair restoration', 'Eye clinic', 'Fertility clinic', 'Other'];
const UK_BUDGETS = ['Not sure yet', 'Under £2,000', '£2,000 to £5,000', '£5,000 to £10,000', 'Over £10,000'];

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const { language, isEn } = useLanguage();
  const t = translations[language];
  const isUk = isUkPath(useLocation().pathname);
  const [uk, setUk] = useState({ specialty: UK_SPECIALTIES[0], budget: UK_BUDGETS[0] });

  const [formData, setFormData] = useState({
    fullName: '',
    clinicName: '',
    email: '',
    phone: '',
    organizationType: isEn ? 'Licensed Clinic / Medical Center' : 'Yetkili Sağlık Tesisi / Tıp Merkezi',
    authorizationStatus: isEn ? 'Health Tourism Authorization License Active' : 'Sağlık Turizmi Yetki Belgesi Var',
    branch: isEn ? 'Dental Treatments & Implants' : 'Diş Tedavileri & İmplant',
    targetMarket: isEn ? 'United Kingdom (UK)' : 'İngiltere (UK)',
    monthlyBudget: isEn ? '€5,000 - €10,000 / month' : '5.000€ - 10.000€ / ay',
    notes: '',
    kvkk: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError(false);

    try {
      await sendLead({
          fullName: formData.fullName,
          clinicName: formData.clinicName,
          email: formData.email,
          phone: formData.phone,
          // The API only mails the fields it knows, so the rest travels in the message.
          targetCountries: isUk ? 'İngiltere (klinik İngiltere’de)' : formData.targetMarket,
          message: isUk ? [
            `Branş: ${uk.specialty}`,
            `Aylık reklam bütçesi: ${uk.budget}`,
            formData.notes && `Not: ${formData.notes}`
          ].filter(Boolean).join('\n') : [
            `Kuruluş türü: ${formData.organizationType}`,
            `Yetki belgesi: ${formData.authorizationStatus}`,
            `Branş: ${formData.branch}`,
            `Aylık bütçe: ${formData.monthlyBudget}`,
            formData.notes && `Not: ${formData.notes}`
          ].filter(Boolean).join('\n'),
          formType: isUk ? 'İngiltere kliniği başvurusu' : isEn ? 'B2B Healthcare Strategy & Eligibility Review' : 'Sağlık Turizmi Yetki & Pazar Uygunluk Değerlendirmesi'
      }, {
        event_category: 'ConsultationModal',
        service_group: 'Healthcare Strategy Review',
        content_id: 'om-b2b-modal'
      });
      setSubmitted(true);
      try {
        confetti({
          particleCount: 90,
          spread: 60,
          origin: { y: 0.5 }
        });
      } catch { /* The accepted request remains successful if effects fail. */ }
    } catch {
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-om-navy/60 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative [font-family:var(--om-font)] max-h-[92vh] w-full max-w-2xl space-y-5 overflow-y-auto rounded-2xl border border-om-border bg-white p-6 text-left sm:p-10">
        
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label={isEn ? "Close" : "Kapat"}
          className="absolute right-5 top-5 cursor-pointer rounded-full bg-om-arctic p-2.5 text-om-navy transition-colors hover:bg-om-glacier"
        >
          <X className="w-5 h-5 text-om-navy" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-om-arctic text-om-blue">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-semibold text-om-navy">
              {isUk ? 'Thank you, we have your details' : t.modal.successTitle}
            </h3>
            <p className="text-[16px] text-om-muted max-w-md mx-auto leading-relaxed">
              {isUk ? 'We will look at your website and reply by email.' : t.modal.successDesc}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="om-btn om-btn-primary cursor-pointer"
            >
              {t.modal.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {submitError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-[16px] text-red-700">{isEn ? 'Your request could not be sent. Please try again or contact us directly.' : 'Talebiniz gönderilemedi. Lütfen yeniden deneyin veya doğrudan iletişime geçin.'}</p>}
            
            <div className="space-y-1 pr-10">
              <div className="flex items-center gap-2 text-[15px] font-semibold text-om-blue">
                <Sparkles className="w-3 h-3 text-om-blue" />
                {isUk ? 'For UK clinics' : isEn ? 'Strategy & Eligibility Review' : 'Strateji & Uygunluk Değerlendirmesi'}
              </div>
              <h3 className="tracking-[-0.04em] text-[clamp(23px,2.6vw,30px)] font-bold leading-[1.15] text-om-navy text-balance">
                {isUk ? 'Tell us about your clinic' : isEn ? 'Evaluate Your Clinic’s Market & Channel Eligibility' : 'Kliniğinizin Yetki, Hedef Ülke ve Kanal Uygunluğunu Değerlendirelim'}
              </h3>
              <p className="text-[16px] leading-[1.5] text-om-muted">
                {isUk ? 'Leave your details and what you would like more of. We will look at your website before we reply.' : isEn 
                  ? 'Request a targeted 30-minute growth consultation for authorized healthcare providers, hospitals, and facilitators.'
                  : 'Yetkili sağlık tesisleri, hastaneler ve aracı kuruluşlar için hedef pazar, reklam kanalları ve hasta edinim modeli analizi.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">{t.modal.fullName} *</label>
                <input
                  type="text"
                  required
                  placeholder={isUk ? "Your name" : isEn ? "Dr. / Mgr. Full Name" : "Dr. / Ynt. Ad Soyad"}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">{t.modal.clinicName} *</label>
                <input
                  type="text"
                  required
                  placeholder={isUk ? "Clinic or practice name" : isEn ? "Clinic or Hospital Name" : "Klinik veya Hastane Adı"}
                  value={formData.clinicName}
                  onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">{t.modal.email} *</label>
                <input
                  type="email"
                  required
                  placeholder={isUk ? "you@yourclinic.co.uk" : "contact@clinic.com"}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">{t.modal.phone} *</label>
                <input
                  type="tel"
                  required
                  placeholder={isUk ? "07… or 020…" : "+90 5XX / +44 7XX"}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                />
              </div>
            </div>

            {isUk && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="ukSpecialty" className="block text-[15px] font-semibold text-om-navy">Specialty *</label>
                  <select id="ukSpecialty" value={uk.specialty} onChange={(e) => setUk({ ...uk, specialty: e.target.value })} className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue">
                    {UK_SPECIALTIES.map(item => <option key={item}>{item}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label htmlFor="ukBudget" className="block text-[15px] font-semibold text-om-navy">Monthly ad budget *</label>
                  <select id="ukBudget" value={uk.budget} onChange={(e) => setUk({ ...uk, budget: e.target.value })} className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue">
                    {UK_BUDGETS.map(item => <option key={item}>{item}</option>)}
                  </select>
                </div>
              </div>
            )}

            {!isUk && <>
            {/* B2B Qualification Fields: Kuruluş Türü & Yetki Durumu */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">
                  {isEn ? 'Organization Type *' : 'Kuruluş Türü *'}
                </label>
                <select
                  value={formData.organizationType}
                  onChange={(e) => setFormData({ ...formData, organizationType: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                >
                  {isEn ? (
                    <>
                      <option>Licensed Clinic / Medical Center</option>
                      <option>Private Hospital / Health Group</option>
                      <option>Physician Practice / Doctor Office</option>
                      <option>Authorized Medical Tourism Facilitator / Agency</option>
                    </>
                  ) : (
                    <>
                      <option>Yetkili Sağlık Tesisi / Tıp Merkezi</option>
                      <option>Özel Hastane / Sağlık Grubu</option>
                      <option>Hekim Muayenehanesi</option>
                      <option>Yetkili Uluslararası Sağlık Turizmi Aracı Kuruluşu</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">
                  {isEn ? 'Authorization License Status *' : 'Yetki Belgesi Durumu *'}
                </label>
                <select
                  value={formData.authorizationStatus}
                  onChange={(e) => setFormData({ ...formData, authorizationStatus: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                >
                  {isEn ? (
                    <>
                      <option>Health Tourism Authorization License Active</option>
                      <option>Application / Evaluation in Progress</option>
                      <option>Not Yet / Inquiring Requirements</option>
                    </>
                  ) : (
                    <>
                      <option>Sağlık Turizmi Yetki Belgesi Var</option>
                      <option>Başvuru / Hazırlık Aşamasında</option>
                      <option>Henüz Yok / Süreç Bilgisi İstiyorum</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* B2B Qualification Fields: Branş & Hedef Pazar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">
                  {isEn ? 'Medical Branch *' : 'Tıbbi Branş *'}
                </label>
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                >
                  {isEn ? (
                    <>
                      <option>Dental Treatments & Implants</option>
                      <option>Hair Transplant</option>
                      <option>Plastic & Aesthetic Surgery</option>
                      <option>Bariatric / Obesity Surgery</option>
                      <option>Eye Surgery & Ophthalmology</option>
                      <option>IVF & Reproductive Health</option>
                      <option>Orthopedics / Neurosurgery</option>
                      <option>General Hospital Services</option>
                    </>
                  ) : (
                    <>
                      <option>Diş Tedavileri & İmplant</option>
                      <option>Saç Ekimi</option>
                      <option>Plastik & Estetik Cerrahi</option>
                      <option>Obezite Cerrahisi</option>
                      <option>Göz Cerrahisi</option>
                      <option>Tüp Bebek (IVF)</option>
                      <option>Ortopedi / Cerrahi</option>
                      <option>Genel Hastane Hizmetleri</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[15px] font-semibold text-om-navy">
                  {isEn ? 'Primary Target Market *' : 'Birincil Hedef Pazar *'}
                </label>
                <select
                  value={formData.targetMarket}
                  onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                  className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
                >
                  {isEn ? (
                    <>
                      <option>United Kingdom (UK)</option>
                      <option>Germany, Austria, Switzerland (DACH)</option>
                      <option>Gulf Region (GCC - UAE, Saudi Arabia, Kuwait)</option>
                      <option>CIS & Russian Speaking Markets</option>
                      <option>Western Europe (France, Netherlands, Belgium)</option>
                      <option>Other / Multi-Regional</option>
                    </>
                  ) : (
                    <>
                      <option>İngiltere (UK)</option>
                      <option>Almanya & DACH (Avusturya, İsviçre)</option>
                      <option>Körfez Ülkeleri (GCC - BAE, Suudi Arabistan, Kuveyt)</option>
                      <option>BDT & Rusya Pazarı</option>
                      <option>Batı Avrupa (Fransa, Hollanda, Belçika)</option>
                      <option>Diğer / Çoklu Bölge</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* Aylık Reklam Bütçesi Aralığı */}
            <div className="space-y-1">
              <label className="block text-[15px] font-semibold text-om-navy">
                {isEn ? 'Planned Monthly Ad Budget *' : 'Planlanan Aylık Reklam Bütçesi Aralığı *'}
              </label>
              <select
                value={formData.monthlyBudget}
                onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
              >
                {isEn ? (
                  <>
                    <option>€2,000 - €5,000 / month</option>
                    <option>€5,000 - €10,000 / month</option>
                    <option>€10,000 - €25,000 / month</option>
                    <option>€25,000+ / month</option>
                    <option>Planning Phase / Inquiring Recommended Budget</option>
                  </>
                ) : (
                  <>
                    <option>2.000€ - 5.000€ / ay</option>
                    <option>5.000€ - 10.000€ / ay</option>
                    <option>10.000€ - 25.000€ / ay</option>
                    <option>25.000€+ / ay</option>
                    <option>Planlama Aşamasında / Öneri İstiyorum</option>
                  </>
                )}
              </select>
            </div>
            </>}

            <div className="space-y-1">
              <label className="block text-[15px] font-semibold text-om-navy">{t.modal.notes}</label>
              <textarea
                rows={2}
                placeholder={isUk ? "Your website and the treatments you want more enquiries for" : isEn ? "Target countries or specific requirements..." : "Hedef ülkeler veya merak ettiğiniz konular..."}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full rounded-xl border border-om-border bg-white/80 px-4 py-3 text-[16px] text-om-navy focus:outline-none focus:ring-2 focus:ring-om-blue"
              ></textarea>
            </div>

            {/* Compliance reminder */}
            <div className="rounded-xl border border-om-glacier bg-om-arctic px-5 py-3 text-[15px] leading-snug text-om-navy">
              {isEn
                ? 'Please do not submit patient medical records or health data; this form is exclusively for agency partnership inquiries.'
                : 'Lütfen hasta sağlık bilgisi veya tıbbi kayıt paylaşmayınız; form sadece ajans iş birliği görüşmeleri içindir.'}
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                id="modalKvkk"
                required
                checked={formData.kvkk}
                onChange={(e) => setFormData({ ...formData, kvkk: e.target.checked })}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-om-blue"
              />
              <label htmlFor="modalKvkk" className="cursor-pointer text-[15px] text-om-muted">
                {isUk ? 'I agree that Overseas may use these details to reply to my enquiry.' : t.modal.kvkk}
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="om-btn om-btn-primary w-full cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>{isUk ? 'Sending…' : t.modal.submitting}</span>
              ) : (
                <>
                  <span>{isUk ? 'Send' : t.modal.submit}</span>
                  <Send className="w-4 h-4 text-white" />
                </>
              )}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
