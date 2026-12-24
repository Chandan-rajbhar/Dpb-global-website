import { Link } from 'react-router-dom';
import brandLogoImg from '../../assets/brand-logo.jpg';

export default function BrandLogo({ light = false, size = 'md' }) {
  const heightClass = size === 'sm' ? 'h-8 sm:h-9' : 'h-10 sm:h-11';

  return (
    <Link
      to="/"
      className={`inline-flex items-center group focus:outline-none ${
        light ? 'brand-logo-pill bg-white/95 px-3 py-1.5 rounded-xl shadow-xs' : ''
      }`}
    >
      <img
        src={brandLogoImg}
        alt="Dunn, Pierre Barnett & Company Canada Limited"
        className={`${heightClass} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]`}
      />
    </Link>
  );
}
