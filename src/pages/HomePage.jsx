import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  PackageCheck,
  FileCheck2,
  CheckCircle2,
  BadgeInfo,
  Clock,
  Sparkles,
  Pill,
} from 'lucide-react';
import heroPharmacistImg from '../assets/images/hero-pharmacist.jpg';
import pharmacyInteriorImg from '../assets/images/pharmacy-interior.jpg';
import pharmacistProfileImg from '../assets/images/pharmacist-profile.jpg';
import { pharmacyConfig, getWhatsAppUrl } from '../config/pharmacyConfig';
import { quickHighlights, storePillars } from '../data/servicesData';
import { usePharmacyStore } from '../context/PharmacyStoreContext';
import { SectionHeading } from '../components/common/SectionHeading';
import { MedicineCard } from '../components/medicines/MedicineCard';
import { MedicineDetailModal } from '../components/medicines/MedicineDetailModal';

const HIGHLIGHT_ICONS = {
  shieldCheck: ShieldCheck,
  userCheck: UserCheck,
  packageCheck: PackageCheck,
  fileCheck: FileCheck2,
};

export function HomePage() {
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const { medicines, pharmacist, publicPharmacyInfo } = usePharmacyStore();
  const featuredMedicines = medicines.slice(0, 4);

  return (
    <div className="pb-6">
      {/* 1. LAVENDER HERO SECTION (Inspired by reference layout) */}
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-lavender via-[#EFEBFF] to-[#F7F5FF] shadow-[0_20px_60px_-28px_rgba(81,53,139,0.28)]">
          {/* Subtle decorative colour blobs */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-mint/70 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 right-16 h-64 w-64 rounded-full bg-peach/70 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-6 top-6 h-24 w-24 bg-dot-lavender opacity-60"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 px-6 pb-8 pt-10 sm:px-10 sm:pt-12 lg:grid-cols-12 lg:gap-6 lg:px-14 lg:pb-0 lg:pt-10">
            {/* Left Copy Column */}
            <div className="flex flex-col items-start lg:col-span-7 lg:py-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-bold text-royal-purple shadow-sm backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                Your Neighbourhood Modern Pharmacy
              </span>

              <h1 className="mt-5 text-[2.2rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                Your Health,{' '}
                <span className="block bg-gradient-to-r from-royal-purple via-[#6E4BC4] to-teal bg-clip-text text-transparent">
                  Our Everyday Priority
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
                A cheerful, organised pharmacy experience. Browse updated everyday
                medicines, check availability in seconds, and get clear guidance
                from our counter pharmacist.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/medicines"
                  className="inline-flex items-center gap-2 rounded-full bg-royal-purple px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-8px_rgba(81,53,139,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-deep-purple"
                >
                  Explore Medicines
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/90 px-6 py-3 text-sm font-bold text-royal-purple shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-royal-purple/20 hover:bg-white"
                >
                  <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                  Contact Pharmacy
                </Link>
              </div>

              {/* Compact Trust Strip inside Hero */}
              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-semibold text-ink-muted sm:text-[13px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/90 px-3 py-1.5 text-[#0E6B66]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Daily: 8 AM – 10 PM
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/90 px-3 py-1.5 text-[#A74243]">
                  <Pill className="h-3.5 w-3.5" aria-hidden="true" />
                  Catalogue Updated {publicPharmacyInfo.lastCatalogueUpdate}
                </span>
              </div>
            </div>

            {/* Right Visual Composition (Echoes reference arch backdrop + floating elements) */}
            <div className="relative flex justify-center lg:col-span-5 lg:justify-end lg:self-end">
              <div className="relative w-full max-w-[390px] pt-6">
                {/* Soft decorative colour ring offset behind arch */}
                <div
                  className="absolute -right-2 bottom-0 top-10 left-8 rounded-t-[160px] rounded-b-[40px] bg-gradient-to-b from-mint via-peach/70 to-lavender lg:rounded-b-none"
                  aria-hidden="true"
                />

                {/* Pharmacist Hero Photo */}
                <div className="relative z-10 overflow-hidden rounded-t-[150px] rounded-b-[32px] border-4 border-white/90 bg-[#E6E2F8] shadow-[0_18px_40px_-18px_rgba(81,53,139,0.28)] lg:border-b-0 lg:rounded-b-none">
                  <img
                    src={heroPharmacistImg}
                    alt="Friendly pharmacist holding everyday medicine pack"
                    className="mx-auto aspect-[4/5] w-full object-cover object-top"
                  />
                </div>

                {/* Subtle floating medical badge 1 */}
                <div
                  className="animate-float-slow absolute -left-2 top-16 z-20 flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(37,35,58,0.2)] sm:-left-6"
                  aria-hidden="true"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-mint text-teal">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-extrabold text-ink">Everyday Care</p>
                    <p className="text-[10px] font-medium text-ink-soft">Clear MRP &amp; Stock</p>
                  </div>
                </div>

                {/* Subtle floating medical badge 2 */}
                <div
                  className="animate-float-delayed absolute -right-2 bottom-8 z-20 flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(37,35,58,0.2)] sm:-right-4 sm:bottom-10"
                  aria-hidden="true"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-peach text-[#D65A5B]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-extrabold text-ink">Counter Guidance</p>
                    <p className="text-[10px] font-medium text-ink-soft">Friendly Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK INFORMATION CARDS (4 distinct pastel cards) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickHighlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.iconName] || ShieldCheck;
            return (
              <div
                key={item.id}
                className={`card-interactive flex items-start gap-3.5 rounded-[24px] border p-5 ${item.bgClass} ${item.accentBorder}`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${item.iconBgClass}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[0.98rem] font-extrabold text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED MEDICINES (4 colourful product cards) */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <SectionHeading
          eyebrow="Featured Shelf"
          eyebrowTone="mint"
          title="Popular Everyday Medicines"
          subtitle="Clear MRP in INR and updated stock indicators across everyday essentials."
          action={
            <Link
              to="/medicines"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCD5FA] bg-white px-5 py-2.5 text-sm font-bold text-royal-purple shadow-sm transition-all hover:bg-lavender"
            >
              View All Medicines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredMedicines.map((med) => (
            <MedicineCard
              key={med.id}
              medicine={med}
              onSelect={setSelectedMedicine}
              compact
            />
          ))}
        </div>
      </section>

      {/* 4. PHARMACY INTRODUCTION (Mint editorial split composition) */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="overflow-hidden rounded-[34px] bg-gradient-to-br from-mint via-[#EAF9F3] to-white p-6 shadow-[0_14px_40px_-24px_rgba(25,166,160,0.3)] sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[26px] border-4 border-white shadow-lg">
                <img
                  src={pharmacyInteriorImg}
                  alt="Bright modern VelaRx Pharmacy interior with neatly organized pastel shelves"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col items-start lg:col-span-6">
              <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-dark shadow-sm">
                Inside VelaRx
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-[2.1rem]">
                A brighter, calmer way to visit your neighbourhood pharmacy.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Designed around clarity and comfort, our shelves are neatly
                grouped so everyday essentials, vitamins, and prescription items
                are easy to locate and verify.
              </p>

              <ul className="mt-5 space-y-2.5">
                {storePillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-2.5 text-sm font-semibold text-ink"
                  >
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    {pillar}
                  </li>
                ))}
              </ul>

              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                About Our Pharmacy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PHARMACIST PROFILE SPOTLIGHT (Warm peach/coral horizontal card) */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-r from-peach via-[#FDF0E9] to-soft-yellow/60 p-6 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-coral/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-4">
              <div className="mx-auto max-w-[260px] overflow-hidden rounded-[28px] border-4 border-white bg-lavender-soft shadow-lg md:mx-0">
                <img
                  src={pharmacist?.photo || pharmacistProfileImg}
                  alt={pharmacist?.fullName || pharmacyConfig.pharmacist.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C24A4B] shadow-sm">
                <BadgeInfo className="h-3.5 w-3.5" aria-hidden="true" />
                Meet Our Pharmacist
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
                {pharmacist?.fullName || 'To Be Updated'},{' '}
                <span className="font-bold text-royal-purple">
                  {pharmacist?.qualification || pharmacyConfig.pharmacist.credentials}
                </span>
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink-muted">
                {pharmacyConfig.pharmacist.role}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {pharmacyConfig.pharmacist.shortBio}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Registration Number
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {pharmacist?.registrationNumber || 'Available at Counter'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Registration Authority
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {pharmacyConfig.pharmacist.registrationAuthority}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/licence"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-royal-purple shadow-sm transition-colors hover:bg-lavender"
                >
                  View Licence &amp; Pharmacist Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COLOURFUL CONTACT CTA BANNER (Royal Purple / Deep Purple + Teal/Coral accents) */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-royal-purple via-[#462D7B] to-deep-purple px-6 py-12 text-white shadow-[0_24px_60px_-24px_rgba(57,37,104,0.65)] sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-coral/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-dot-white opacity-40"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-mint backdrop-blur-sm">
                Need Stock Confirmation?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                Questions about a medicine or visiting hours?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-lavender/90 sm:text-base">
                Reach our counter directly by phone or WhatsApp before dropping
                by {publicPharmacyInfo.addressLine2}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-royal-purple shadow-md transition-transform hover:-translate-y-0.5 hover:bg-lavender"
              >
                <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                Contact Us
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <MedicineDetailModal
        medicine={selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
      />
    </div>
  );
}
