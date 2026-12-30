import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Logo } from '../common/Logo';
import { pharmacyConfig, getWhatsAppUrl } from '../../config/pharmacyConfig';
import { usePharmacyStore } from '../../context/PharmacyStoreContext';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { publicPharmacyInfo } = usePharmacyStore();
  return (
    <footer className="mt-16 border-t border-[#EAE6F8] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo showSub />
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              A bright neighbourhood pharmacy catalogue presenting medicines,
              pharmacist details, and store contact information.
            </p>
            <span className="inline-flex rounded-full bg-lavender-soft px-3 py-1 text-xs font-semibold text-royal-purple">
              {pharmacyConfig.brand.badgeLabel}
            </span>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-ink-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-royal-purple">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/medicines"
                  className="transition-colors hover:text-royal-purple"
                >
                  Medicines Catalogue
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-royal-purple"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/licence"
                  className="transition-colors hover:text-royal-purple"
                >
                  Licence &amp; Pharmacist
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-royal-purple"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Hours */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
              Working Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {pharmacyConfig.hours.map((entry) => (
                <li key={entry.days} className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">{entry.days}</p>
                    <p>{entry.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-coral"
                  aria-hidden="true"
                />
                <span>
                  {publicPharmacyInfo.addressLine1},{' '}
                  {publicPharmacyInfo.addressLine2}
                </span>
              </li>
              <li>
                <a
                  href={publicPharmacyInfo.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-ink transition-colors hover:text-royal-purple"
                >
                  <Phone className="h-4 w-4 shrink-0 text-royal-purple" aria-hidden="true" />
                  {publicPharmacyInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-2 text-xs font-bold text-[#0E6B66] transition-colors hover:bg-[#C8EEDF]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#F0EDF8] pt-6 text-xs text-ink-soft sm:flex-row">
          <p>
            &copy; {CURRENT_YEAR} {publicPharmacyInfo.name}. All rights reserved.
          </p>
          <p>Visit the pharmacy counter or contact us for stock enquiries.</p>
        </div>
      </div>
    </footer>
  );
}
