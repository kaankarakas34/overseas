import { useLanguage } from '../../context/LanguageContext';

// Shown above the submit button when sendLead could not confirm delivery.
export const FormError = () => {
  const { isEn } = useLanguage();
  return (
    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-left text-[16px] leading-snug text-red-700">
      {isEn
        ? 'We couldn’t confirm your request. Your details are still here. Please try again or call us: '
        : 'Talebinizin iletildiğini doğrulayamadık. Bilgileriniz formda duruyor. Lütfen tekrar deneyin veya bizi arayın: '}
      <a href="tel:+905363197697" className="font-semibold underline underline-offset-4">0536 319 76 97</a>
    </p>
  );
};
