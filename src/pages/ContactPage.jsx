import { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { pharmacyConfig, getWhatsAppUrl } from '../config/pharmacyConfig';
import { usePharmacyStore } from '../context/PharmacyStoreContext';
import { submitEnquiry } from '../services/enquiryService';
import { DemoNotice } from '../components/common/DemoNotice';

const INITIAL_FORM = {
  name: '',
  contact: '',
  topic: 'Medicine Availability',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const trimmedContact = values.contact.trim();
  const isPhone = /^[+\d\s-]{8,15}$/.test(trimmedContact);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
  if (!trimmedContact || (!isPhone && !isEmail)) {
    errors.contact = 'Enter a valid phone number or email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }
  return errors;
}

export function ContactPage() {
  const { publicPharmacyInfo } = usePharmacyStore();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      const result = await submitEnquiry(formData);
      setConfirmation(result);
      setFormData(INITIAL_FORM);
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-10">
      {/* Pastel Hero Header */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-[34px] bg-gradient-to-r from-peach via-[#FDF3EE] to-lavender px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B64849] shadow-sm">
                Contact Us
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
                Reach {publicPharmacyInfo.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Check medicine availability, store timings, or directions before
                you visit our counter.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={publicPharmacyInfo.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-royal-purple px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-deep-purple"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Details + Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] bg-lavender-soft p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-royal-purple shadow-sm">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-ink-soft">
                  Phone Number
                </p>
                <a
                  href={publicPharmacyInfo.phoneHref}
                  className="mt-1 block text-base font-extrabold text-ink hover:text-royal-purple"
                >
                  {publicPharmacyInfo.phoneDisplay}
                </a>
              </div>

              <div className="rounded-[24px] bg-mint-soft p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-teal shadow-sm">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-ink-soft">
                  WhatsApp
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-base font-extrabold text-teal-dark hover:underline"
                >
                  {pharmacyConfig.contact.whatsappDisplay}
                </a>
              </div>

              <div className="rounded-[24px] bg-peach-soft p-5 sm:col-span-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-coral shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-ink-soft">
                  Complete Address
                </p>
                <p className="mt-1 text-sm font-extrabold text-ink sm:text-base">
                  {publicPharmacyInfo.name} — {publicPharmacyInfo.fullAddress}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {pharmacyConfig.contact.landmark}
                </p>
              </div>

              <div className="rounded-[24px] bg-yellow-soft p-5 sm:col-span-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6509]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Working Hours
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {pharmacyConfig.hours.map((entry) => (
                    <div key={entry.days} className="rounded-xl bg-white/80 p-3">
                      <p className="text-xs font-bold text-ink">{entry.days}</p>
                      <p className="mt-0.5 text-xs font-semibold text-ink-muted">
                        {entry.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Location Map */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-[26px] border border-[#EAE6F6] bg-white shadow-[var(--shadow-card)]">
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#F2EFFA] px-5 py-3.5">
                <span className="truncate text-xs font-bold text-ink sm:text-sm">
                  Indiranagar, Bengaluru
                </span>
                <a
                  href={pharmacyConfig.contact.mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lavender-soft px-3 py-1 text-xs font-bold text-royal-purple transition-colors hover:bg-lavender"
                >
                  Open Map
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative min-h-[260px] w-full flex-1 overflow-hidden bg-lavender-soft/60 sm:min-h-[280px] lg:min-h-[300px]">
                <iframe
                  title="VelaRx Pharmacy Location Map"
                  src={pharmacyConfig.contact.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  className="absolute inset-0 block h-full w-full"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Validated Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-[30px] border border-[#EAE6F6] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="text-2xl font-extrabold text-ink">
                Send a Quick Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Ask about medicine stock, timings, or general pharmacy guidance.
              </p>

              {confirmation ? (
                <div className="mt-6 rounded-[24px] border border-[#BFE8D9] bg-mint-soft p-6 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white shadow-sm">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-ink">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-ink-muted">
                    Thank you,{' '}
                    <span className="font-bold text-ink">
                      {confirmation.payload.name}
                    </span>
                    . Your reference is{' '}
                    <span className="font-bold text-teal-dark">
                      {confirmation.referenceId}
                    </span>{' '}
                    ({confirmation.submittedAt}). Our counter team will assist you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-royal-purple px-5 py-2.5 text-sm font-bold text-white hover:bg-deep-purple"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder="e.g. Rohan Deshmukh"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-2xl border bg-canvas px-4 py-3 text-sm font-medium text-ink transition-colors focus:bg-white focus:outline-none ${
                        errors.name
                          ? 'border-coral focus:border-coral'
                          : 'border-[#E5E0F5] focus:border-royal-purple'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-semibold text-[#C24546]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-muted"
                    >
                      Phone Number or Email
                    </label>
                    <input
                      id="enquiry-contact"
                      type="text"
                      value={formData.contact}
                      onChange={handleChange('contact')}
                      placeholder="e.g. +91 98000 12345"
                      aria-invalid={Boolean(errors.contact)}
                      className={`w-full rounded-2xl border bg-canvas px-4 py-3 text-sm font-medium text-ink transition-colors focus:bg-white focus:outline-none ${
                        errors.contact
                          ? 'border-coral focus:border-coral'
                          : 'border-[#E5E0F5] focus:border-royal-purple'
                      }`}
                    />
                    {errors.contact && (
                      <p className="mt-1 text-xs font-semibold text-[#C24546]">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-topic"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-muted"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry-topic"
                      value={formData.topic}
                      onChange={handleChange('topic')}
                      className="w-full rounded-2xl border border-[#E5E0F5] bg-canvas px-4 py-3 text-sm font-semibold text-ink focus:border-royal-purple focus:bg-white focus:outline-none"
                    >
                      <option>Medicine Availability</option>
                      <option>Store Hours &amp; Directions</option>
                      <option>General Pharmacy Question</option>
                      <option>Feedback</option>
                    </select>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="enquiry-message"
                        className="text-xs font-bold uppercase tracking-wider text-ink-muted"
                      >
                        Message
                      </label>
                      <span className="text-[11px] font-medium text-ink-soft">
                        {formData.message.length}/400
                      </span>
                    </div>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      maxLength={400}
                      value={formData.message}
                      onChange={handleChange('message')}
                      placeholder="Write the medicine name or question you'd like to confirm..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full resize-none rounded-2xl border bg-canvas px-4 py-3 text-sm font-medium text-ink transition-colors focus:bg-white focus:outline-none ${
                        errors.message
                          ? 'border-coral focus:border-coral'
                          : 'border-[#E5E0F5] focus:border-royal-purple'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-semibold text-[#C24546]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-purple px-6 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-pill)] transition-all hover:bg-deep-purple disabled:opacity-65"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitting ? 'Validating...' : 'Submit Enquiry'}
                  </button>
                </form>
              )}

              <DemoNotice
                tone="lavender"
                className="mt-6"
                message="Please avoid sharing sensitive medical records or personal prescriptions through this quick enquiry form."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
