import { FileText, UserCheck, ShieldCheck, Clock, MapPin } from 'lucide-react';
import pharmacistProfileImg from '../assets/images/pharmacist-profile.jpg';
import { pharmacyConfig } from '../config/pharmacyConfig';
import { usePharmacyStore } from '../context/PharmacyStoreContext';

export function LicencePage() {
  const { publicPharmacyInfo, pharmacist } = usePharmacyStore();
  return (
    <div className="pb-10">
      {/* Page Intro Header */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-[34px] bg-gradient-to-r from-lavender via-[#F4F1FF] to-mint px-6 py-10 sm:px-10 sm:py-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-purple shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Transparency &amp; Credentials
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              Licence &amp; Registered Pharmacist
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Dedicated section for our retail drug licence details and
              supervising registered pharmacist profile.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: DRUG LICENCE */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-[#E5DFFA] bg-white shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFEBFB] bg-lavender/65 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal-purple text-white shadow-sm">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-ink">
                  Drug Licence Details
                </h2>
                <p className="text-xs font-semibold text-ink-muted">
                  Retail pharmacy licensing information
                </p>
              </div>
            </div>

            <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-royal-purple shadow-sm">
              Displayed In Store
            </span>
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
            {publicPharmacyInfo.licenceItems.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-2xl border border-[#F0EDF8] bg-canvas p-4 sm:p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-royal-purple">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-extrabold text-ink sm:text-[0.98rem]">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs text-ink-soft">{item.note}</p>
              </div>
            ))}
          </div>

          <p className="border-t border-[#F0EDF8] bg-canvas/60 px-6 py-3.5 text-xs font-medium text-ink-soft sm:px-8">
            {pharmacyConfig.licence.note}
          </p>
        </div>
      </section>

      {/* SECTION 2: REGISTERED PHARMACIST */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-[#C6EADB] bg-gradient-to-br from-mint/75 via-[#EFFBF6] to-white shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D2EFE3] px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal text-white shadow-sm">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-ink">
                  Registered Pharmacist
                </h2>
                <p className="text-xs font-semibold text-ink-muted">
                  Supervising pharmacist profile
                </p>
              </div>
            </div>

            <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-teal-dark shadow-sm">
              In-Store Supervision
            </span>
          </div>

          <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[260px] overflow-hidden rounded-[26px] border-4 border-white bg-white shadow-lg lg:mx-0">
                <img
                  src={pharmacist?.photo || pharmacistProfileImg}
                  alt={pharmacist?.fullName || 'Registered Pharmacist'}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div>
                <h3 className="text-2xl font-extrabold text-ink sm:text-3xl">
                  {pharmacist?.fullName || 'Pharmacist Profile Pending'}
                </h3>
                <p className="mt-1 text-sm font-bold text-teal-dark">
                  {pharmacist?.qualification || pharmacyConfig.pharmacist.credentials}{' '}
                  &bull; {pharmacyConfig.pharmacist.role}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {pharmacist
                    ? pharmacyConfig.pharmacist.shortBio
                    : 'Pharmacist details can be updated anytime from the pharmacy counter management system.'}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Registration Number
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-ink">
                    {pharmacist?.registrationNumber || 'Available at Pharmacy Counter'}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Registration Authority
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-ink">
                    {pharmacyConfig.pharmacist.registrationAuthority}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    Duty Hours
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {pharmacyConfig.pharmacist.dutyHours}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                    Practice Location
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {publicPharmacyInfo.addressLine2}
                  </p>
                </div>
              </div>

              <p className="text-xs font-medium text-ink-soft">
                Note: {pharmacyConfig.pharmacist.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
