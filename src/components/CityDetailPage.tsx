import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Phone, Send, CheckCircle2, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CityItem, MASTER_CITIES } from '../data/masterPlanData';
import { MASTER_CITIES_EN } from '../i18n/masterPlanData.en';
import { useLanguage } from '../context/LanguageContext';
import { placePage, withPlacePage } from '../data/placePages.mjs';
import { PlacePageBody } from './PlacePageBody';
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
  const city: CityItem = withPlacePage(citiesList.find(c => c.slug === slug) || citiesList[0], isEn);
  const ownPage = placePage(city.slug, isEn);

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

      {ownPage && <PlacePageBody page={ownPage} isEn={isEn} onOpenConsultation={onOpenConsultation} />}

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
