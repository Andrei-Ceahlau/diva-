import { Instagram } from 'lucide-react';
import { INSTAGRAM_URL } from '../../constants/social';

const InstagramFloatingButton = () => {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] px-3.5 py-3 text-white shadow-lg shadow-blue-950/25 ring-2 ring-white/90 transition-transform hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-950/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 sm:bottom-7 sm:right-7 sm:gap-2 sm:px-5 sm:py-3.5"
      aria-label="Deschide pagina de Instagram Florăria Diva (@flori_suceava)"
    >
      <Instagram className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" strokeWidth={2} />
      <span className="hidden max-w-[10rem] text-sm font-semibold leading-tight sm:inline sm:max-w-none sm:text-base">
        Ne urmărești pe Instagram?
      </span>
    </a>
  );
};

export default InstagramFloatingButton;
