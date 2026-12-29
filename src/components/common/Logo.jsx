import { Link } from 'react-router-dom';
import { pharmacyConfig } from '../../config/pharmacyConfig';

export function Logo({ size = 'md', showSub = false }) {
  const iconSize = size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'lg' ? 'text-2xl' : 'text-[1.3rem]';

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 focus-visible:rounded-xl"
      aria-label={`${pharmacyConfig.brand.fullName} — Home`}
    >
      <span
        className={`relative inline-flex ${iconSize} shrink-0 items-center justify-center rounded-2xl bg-royal-purple shadow-sm transition-transform duration-200 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path
            d="M11.5 12.5L18.4 27.5C19 28.9 21 28.9 21.6 27.5L28.5 12.5"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="11.5" r="4.2" fill="#19A6A0" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`${textSize} font-extrabold tracking-tight text-royal-purple`}
        >
          Vela<span className="text-teal">Rx</span>
        </span>
        {showSub && (
          <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
            Pharmacy
          </span>
        )}
      </span>
    </Link>
  );
}
