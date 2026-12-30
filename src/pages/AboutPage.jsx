import { Link } from 'react-router-dom';
import {
  ClipboardList,
  HeartPulse,
  MessageCircle,
  ThermometerSnowflake,
  Type,
  Sparkles,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Store,
} from 'lucide-react';
import pharmacyInteriorImg from '../assets/images/pharmacy-interior.jpg';
import { pharmacyConfig, getWhatsAppUrl } from '../config/pharmacyConfig';
import { usePharmacyStore } from '../context/PharmacyStoreContext';
import { pharmacyServices } from '../data/servicesData';
import { SectionHeading } from '../components/common/SectionHeading';

const SERVICE_ICONS = {
  clipboardList: ClipboardList,
  heartPulse: HeartPulse,
  messageCircle: MessageCircle,
  thermometerSnowflake: ThermometerSnowflake,
  type: Type,
  sparkles: Sparkles,
};

export function AboutPage() {
  const { publicPharmacyInfo } = usePharmacyStore();
  return (
    <div className="pb-10">
      {/* Lavender & Peach Intro Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[34px] bg-gradient-to-br from-lavender via-[#F4F1FF] to-peach/75 p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-purple shadow-sm">
                <Store className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                About {publicPharmacyInfo.name}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                Thoughtful pharmacy care, designed for everyday comfort.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {publicPharmacyInfo.name} is a neighbourhood retail pharmacy
                focused on clear medicine display, friendly pharmacist guidance,
                and a calm, welcoming store atmosphere.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/medicines"
                  className="inline-flex items-center gap-2 rounded-full bg-royal-purple px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-deep-purple"
                >
                  Browse Medicines
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/licence"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-royal-purple shadow-sm transition-colors hover:bg-lavender-soft"
                >
                  Licence &amp; Pharmacist
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[28px] border-4 border-white shadow-xl">
                <img
                  src={pharmacyInteriorImg}
                  alt="Modern VelaRx Pharmacy shelves and bright counter"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Details Strip (Clean White Band) */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[24px] border border-[#EBE7F8] bg-white p-5 shadow-[var(--shadow-card)]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-royal-purple">
              Store Format
            </p>
            <p className="mt-1.5 text-sm font-bold text-ink">
              {pharmacyConfig.storeDetails.storeType}
            </p>
          </div>
          <div className="rounded-[24px] border border-[#CBECE0] bg-mint-soft p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-dark">
              Storage Environment
            </p>
            <p className="mt-1.5 text-sm font-bold text-ink">
              {pharmacyConfig.storeDetails.storageStandard}
            </p>
          </div>
          <div className="rounded-[24px] border border-[#F5D6C8] bg-peach-soft p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#B7494A]">
              Neighbourhood Served
            </p>
            <p className="mt-1.5 text-sm font-bold text-ink">
              {pharmacyConfig.storeDetails.serviceArea}
            </p>
          </div>
          <div className="rounded-[24px] border border-[#F2E0A6] bg-yellow-soft p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C6509]">
              Catalogue Refreshed
            </p>
            <p className="mt-1.5 text-sm font-bold text-ink">
              {publicPharmacyInfo.lastCatalogueUpdate}
            </p>
          </div>
        </div>
      </section>

      {/* Pharmacy Services (Mint Wrapper Section) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="rounded-[34px] bg-mint/60 px-6 py-10 sm:px-10 sm:py-12">
          <SectionHeading
            eyebrow="Pharmacy Services"
            eyebrowTone="lavender"
            title="Helpful everyday support at the counter"
            subtitle="Clear, straightforward services built around safe dispensing and easy stock checks."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pharmacyServices.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName] || Sparkles;
              return (
                <div
                  key={service.id}
                  className="card-interactive flex flex-col gap-3 rounded-[24px] border border-white bg-white p-5 shadow-sm"
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${service.iconStyle}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-extrabold text-ink">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Working Hours & Contact Split Card */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Working Hours (Lavender card) */}
          <div className="rounded-[30px] bg-lavender p-6 sm:p-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-purple">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Working Hours
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-ink">
              When we are open
            </h2>

            <div className="mt-6 space-y-3">
              {pharmacyConfig.hours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3.5 shadow-sm"
                >
                  <span className="text-sm font-bold text-ink">{entry.days}</span>
                  <span className="text-sm font-extrabold text-royal-purple">
                    {entry.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Address & Quick Contact (White card with coral/teal accents) */}
          <div className="flex flex-col justify-between rounded-[30px] border border-[#EAE6F6] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-peach px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B64849]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Store Location
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Visit or call ahead
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {publicPharmacyInfo.addressLine1}
                <br />
                {publicPharmacyInfo.addressLine2}
              </p>
              <p className="mt-1 text-xs font-semibold text-ink-soft">
                {pharmacyConfig.contact.landmark}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={publicPharmacyInfo.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-royal-purple px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-deep-purple"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {publicPharmacyInfo.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-bold text-[#0E6B66] transition-colors hover:bg-[#C6ECDD]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Store
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
