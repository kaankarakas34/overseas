import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { DOCTOR_AD_EN, DOCTOR_AD_TR } from '../data/doctorAdAgencyPage.mjs';
import { sendLead } from '../lib/sendLead';
import { HealthTourismSeoPage } from './HealthTourismSeoPage';
import { FormError } from './ui/form-error';

const FORM_ID = 'doktor-basvuru-formu';
const FIELD = 'om-focus mt-2 w-full rounded-3xl border border-[var(--om-border)] bg-white px-5 py-3 text-[16px] text-[var(--om-navy)]';
const LABEL = 'block text-[15px] font-medium text-[var(--om-navy)]';

// Başvuru e-postası Türkçe değerlerle gider; ekranda seçilen dilin karşılığı görünür.
const SERVICES = [
  ['Doktor SEO ve GEO', 'SEO and GEO'],
  ['Web sitesi ve içerik', 'Website and content'],
  ['YouTube ve Instagram', 'YouTube and Instagram'],
  ['LinkedIn', 'LinkedIn'],
  ['Basın ve PR', 'Press and PR'],
  ['Doktor marka yönetimi', 'Doctor brand management'],
  ['Yetki belgeli tesis için yurt dışı reklam', 'Advertising abroad for an authorised facility'],
];
const INSTITUTIONS = [
  ['Özel muayenehane', 'Private practice'],
  ['Poliklinik veya tıp merkezi', 'Outpatient clinic or medical centre'],
  ['Özel hastane hekimi', 'Private hospital doctor'],
  ['Yetki belgeli sağlık turizmi kliniği', 'Authorised health tourism clinic'],
  ['Diş kliniği', 'Dental clinic'],
];
const EMPTY = { fullName: '', clinicName: '', specialty: '', institutionType: INSTITUTIONS[0][0], phone: '', email: '', notes: '', selectedServices: [] as string[], consent: false };

function DoctorLeadForm() {
  const { isEn } = useLanguage();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed' | 'sent'>('idle');
  const label = ([tr, en]: string[]) => (isEn ? en : tr);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('sending');
    try {
      await sendLead({
        fullName: form.fullName,
        clinicName: `${form.clinicName} (${form.institutionType} - ${form.specialty})`,
        email: form.email,
        phone: form.phone,
        selectedServices: form.selectedServices,
        message: `[DOKTOR REKLAM AJANSI FORMU]\nBranş: ${form.specialty}\nKurum Türü: ${form.institutionType}\nNotlar: ${form.notes}`,
        formType: 'Doktor Reklam Ajansı Başvuru Formu',
      }, { event_category: 'Doctor' });
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const field = (key: 'fullName' | 'clinicName' | 'specialty' | 'phone' | 'email', text: string, type = 'text', autoComplete = 'off') => (
    <div>
      <label htmlFor={`doktor-${key}`} className={LABEL}>{text}</label>
      <input id={`doktor-${key}`} type={type} required autoComplete={autoComplete} value={form[key]} onChange={event => setForm({ ...form, [key]: event.target.value })} className={FIELD} />
    </div>
  );

  return (
    <section id={FORM_ID} className="mt-20 scroll-mt-32 rounded-3xl bg-[var(--om-arctic)] p-7 sm:p-14">
      <h2 className="text-[28px] font-semibold leading-[1.15] text-[var(--om-navy)] sm:text-[38px] text-balance">
        {isEn ? 'Let us talk about your situation' : 'Durumunuzu birlikte değerlendirelim'}
      </h2>
      <p className="mt-4 max-w-[640px] text-[17px] leading-[1.65] text-[var(--om-muted)]">
        {isEn
          ? 'Tell us your specialty and workplace. We will discuss what can be done within the rules and where to start.'
          : 'Uzmanlığınızı ve çalıştığınız kurumu yazın. Kurallar içinde ne yapılabileceğini ve nereden başlanacağını konuşalım.'}
      </p>

      {status === 'sent' ? (
        <div role="status" className="mt-8 rounded-3xl border border-[var(--om-border)] bg-white p-7">
          <p className="flex items-center gap-3 text-[20px] font-semibold text-[var(--om-navy)]"><CheckCircle2 size={24} aria-hidden="true" className="text-[var(--om-blue)]" />{isEn ? 'We have received your request' : 'Başvurunuz bize ulaştı'}</p>
          <p className="mt-2 text-[17px] text-[var(--om-muted)]">{isEn ? 'We will contact you using the details you gave.' : 'Yazdığınız iletişim bilgilerinden size döneceğiz.'}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {field('fullName', isEn ? 'Full name *' : 'Ad soyad *', 'text', 'name')}
            {field('clinicName', isEn ? 'Practice, clinic or hospital *' : 'Muayenehane, klinik veya hastane *', 'text', 'organization')}
            {field('specialty', isEn ? 'Registered specialty *' : 'Tescilli uzmanlık *')}
            <div>
              <label htmlFor="doktor-kurum" className={LABEL}>{isEn ? 'Type of workplace' : 'Kurum türü'}</label>
              <select id="doktor-kurum" value={form.institutionType} onChange={event => setForm({ ...form, institutionType: event.target.value })} className={FIELD}>
                {INSTITUTIONS.map(item => <option key={item[0]} value={item[0]}>{label(item)}</option>)}
              </select>
            </div>
            {field('phone', isEn ? 'Phone *' : 'Telefon *', 'tel', 'tel')}
            {field('email', isEn ? 'Email *' : 'E-posta *', 'email', 'email')}
          </div>

          <fieldset>
            <legend className={LABEL}>{isEn ? 'What do you need? You can choose more than one.' : 'Neye ihtiyacınız var? Birden fazla seçebilirsiniz.'}</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {SERVICES.map(item => (
                <label key={item[0]} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-[var(--om-border)] bg-white px-5 py-3 text-[16px] text-[var(--om-navy)]">
                  <input
                    type="checkbox"
                    checked={form.selectedServices.includes(item[0])}
                    onChange={event => setForm({ ...form, selectedServices: event.target.checked ? [...form.selectedServices, item[0]] : form.selectedServices.filter(name => name !== item[0]) })}
                    className="size-4 shrink-0 accent-[var(--om-blue)]"
                  />
                  {label(item)}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="doktor-not" className={LABEL}>{isEn ? 'Notes' : 'Notunuz'}</label>
            <textarea id="doktor-not" rows={4} value={form.notes} onChange={event => setForm({ ...form, notes: event.target.value })} className={FIELD} />
            <p className="mt-2 text-[15px] text-[var(--om-muted)]">{isEn ? 'Please do not write any patient information here.' : 'Lütfen bu alana hasta bilgisi yazmayın.'}</p>
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-[var(--om-muted)]">
            <input type="checkbox" required checked={form.consent} onChange={event => setForm({ ...form, consent: event.target.checked })} className="mt-1 size-4 shrink-0 accent-[var(--om-blue)]" />
            {isEn
              ? 'I agree that Overseas Marketing may process my contact details to arrange a consultation and reply to me.'
              : 'İletişim bilgilerimin Overseas Marketing tarafından görüşme ayarlamak ve bana dönüş yapmak için işlenmesini kabul ediyorum.'}
          </label>

          {status === 'failed' && <FormError />}
          <button type="submit" disabled={status === 'sending'} className="om-btn om-btn-primary disabled:opacity-70">
            {status === 'sending' ? (isEn ? 'Sending…' : 'Gönderiliyor…') : (isEn ? 'Request a Consultation' : 'Ön Görüşme Al')} <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
      )}
    </section>
  );
}

export function DoctorAdvertisingAgencyPage() {
  const { isEn } = useLanguage();
  return (
    <HealthTourismSeoPage
      guide={isEn ? DOCTOR_AD_EN : DOCTOR_AD_TR}
      onOpenConsultation={() => document.getElementById(FORM_ID)?.scrollIntoView({ behavior: 'smooth' })}
    >
      <DoctorLeadForm />
    </HealthTourismSeoPage>
  );
}
