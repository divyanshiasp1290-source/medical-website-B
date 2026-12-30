import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  FileText,
  MapPin,
  Pencil,
  Save,
  X,
  Upload,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import {
  usePharmacyStore,
  computeProfileCompletion,
} from '../../context/PharmacyStoreContext';
import {
  Panel,
  FormField,
  inputClassName,
  inputErrorClassName,
} from '../components/AdminUI';

export function AdminPharmacyProfilePage() {
  const { pharmacyProfile, updatePharmacyProfile, stats } = usePharmacyStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(pharmacyProfile);
  const [errors, setErrors] = useState({});
  const logoInputRef = useRef(null);

  const completion = editing
    ? computeProfileCompletion(form)
    : stats.profileCompletion;

  const startEdit = () => {
    setForm(pharmacyProfile);
    setErrors({});
    setEditing(true);
  };

  const cancelEdit = () => {
    setForm(pharmacyProfile);
    setErrors({});
    setEditing(false);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        logo: 'Please select a valid image file.',
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, logo: reader.result }));
        setErrors((prev) => ({ ...prev, logo: '' }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Pharmacy name is required.';
    if (!form.phone.trim()) next.phone = 'Contact number is required.';
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.licenceNumber.trim())
      next.licenceNumber = 'Drug licence number is required.';
    if (!form.licenceHolderName.trim())
      next.licenceHolderName = 'Licence holder name is required.';
    if (!form.address.trim()) next.address = 'Complete address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!form.pincode.trim()) next.pincode = 'Pincode is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;
    updatePharmacyProfile({
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      licenceNumber: form.licenceNumber.trim(),
      licenceHolderName: form.licenceHolderName.trim(),
      licenceType: form.licenceType.trim(),
      licenceValidity: form.licenceValidity.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
    });
    setEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Completion Status & Actions Header */}
      <div className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#EAE6F6] bg-white px-6 py-5 shadow-[var(--shadow-card)] md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-base font-extrabold text-ink">
              Profile Completion: {completion.percent}%
            </h2>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                completion.percent === 100
                  ? 'bg-mint text-[#0E6B66]'
                  : 'bg-soft-yellow text-[#845C00]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {completion.completedCount}/{completion.totalCount} fields
            </span>
          </div>
          <div className="mt-2.5 h-2 max-w-md overflow-hidden rounded-full bg-lavender-soft">
            <div
              className="h-full rounded-full bg-gradient-to-r from-royal-purple to-teal transition-all duration-300"
              style={{ width: `${completion.percent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            Changes saved here immediately reflect on the public VelaRx website
            pages (About, Contact, Licence, and Footer).
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            to="/licence"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFF3] bg-white px-4 py-2 text-xs font-bold text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview Public Page
          </Link>
          {!editing ? (
            <button
              type="button"
              onClick={startEdit}
              className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Information
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={cancelEdit}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFF3] bg-white px-4 py-2 text-xs font-bold text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
              >
                <X className="h-3.5 w-3.5" />
                Cancel Changes
              </button>
              <button
                type="submit"
                form="pharmacy-profile-form"
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
              >
                <Save className="h-3.5 w-3.5" />
                Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      <form
        id="pharmacy-profile-form"
        onSubmit={handleSave}
        className="space-y-6"
        noValidate
      >
        {/* A. Basic Information */}
        <Panel
          title="A. Basic Information"
          subtitle="Pharmacy name, logo, and primary public contact details"
        >
          {!editing ? (
            <div className="grid gap-6 md:grid-cols-12">
              <div className="flex items-center gap-4 md:col-span-4">
                {pharmacyProfile.logo ? (
                  <img
                    src={pharmacyProfile.logo}
                    alt={pharmacyProfile.name}
                    className="h-16 w-16 rounded-2xl border border-[#EAE6F6] object-cover shadow-sm"
                  />
                ) : (
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-purple text-white shadow-sm">
                    <Building2 className="h-7 w-7" />
                  </span>
                )}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Pharmacy Name
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-ink">
                    {pharmacyProfile.name}
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-canvas p-4 md:col-span-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                  Contact Number
                </p>
                <p className="mt-1 text-sm font-extrabold text-ink">
                  {pharmacyProfile.phone}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-4 md:col-span-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                  Email Address
                </p>
                <p className="mt-1 break-all text-sm font-extrabold text-ink">
                  {pharmacyProfile.email}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#EAE6F6] bg-canvas p-4">
                {form.logo ? (
                  <img
                    src={form.logo}
                    alt="Pharmacy logo preview"
                    className="h-16 w-16 rounded-2xl border border-[#EAE6F6] object-cover"
                  />
                ) : (
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-purple text-white">
                    <Building2 className="h-7 w-7" />
                  </span>
                )}
                <div>
                  <p className="text-xs font-extrabold text-ink">
                    Pharmacy Logo
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Upload a custom logo to preview in the admin sidebar.
                  </p>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3.5 py-1.5 text-[11px] font-bold text-royal-purple hover:bg-[#DDD6FF]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Upload Logo
                    </button>
                    {form.logo && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, logo: null }))
                        }
                        className="rounded-full bg-peach-soft px-3 py-1.5 text-[11px] font-bold text-[#B53D3E]"
                      >
                        Reset Default
                      </button>
                    )}
                  </div>
                  {errors.logo && (
                    <p className="mt-1 text-xs font-semibold text-[#B53D3E]">
                      {errors.logo}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField
                  label="Pharmacy Name"
                  htmlFor="pp-name"
                  required
                  error={errors.name}
                >
                  <input
                    id="pp-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    className={errors.name ? inputErrorClassName : inputClassName}
                  />
                </FormField>
                <FormField
                  label="Contact Number"
                  htmlFor="pp-phone"
                  required
                  error={errors.phone}
                >
                  <input
                    id="pp-phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    className={
                      errors.phone ? inputErrorClassName : inputClassName
                    }
                  />
                </FormField>
                <FormField
                  label="Email Address"
                  htmlFor="pp-email"
                  required
                  error={errors.email}
                >
                  <input
                    id="pp-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    className={
                      errors.email ? inputErrorClassName : inputClassName
                    }
                  />
                </FormField>
              </div>
            </div>
          )}
        </Panel>

        {/* B. Licence Information */}
        <Panel
          title="B. Licence Information"
          subtitle="Retail drug licence credentials displayed on the Licence & Pharmacist page"
        >
          {!editing ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Drug Licence Number', pharmacyProfile.licenceNumber],
                ['Licence Holder Name', pharmacyProfile.licenceHolderName],
                ['Licence Type', pharmacyProfile.licenceType],
                ['Licence Validity Information', pharmacyProfile.licenceValidity],
              ].map(([label, val]) => (
                <div key={label} className="rounded-2xl bg-canvas p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-royal-purple">
                    <FileText className="h-3.5 w-3.5" />
                    {label}
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold text-ink">
                    {val || 'Not provided'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Drug Licence Number"
                htmlFor="pp-lic-num"
                required
                error={errors.licenceNumber}
              >
                <input
                  id="pp-lic-num"
                  type="text"
                  value={form.licenceNumber}
                  onChange={handleChange('licenceNumber')}
                  className={
                    errors.licenceNumber ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>
              <FormField
                label="Licence Holder Name"
                htmlFor="pp-lic-holder"
                required
                error={errors.licenceHolderName}
              >
                <input
                  id="pp-lic-holder"
                  type="text"
                  value={form.licenceHolderName}
                  onChange={handleChange('licenceHolderName')}
                  className={
                    errors.licenceHolderName
                      ? inputErrorClassName
                      : inputClassName
                  }
                />
              </FormField>
              <FormField label="Licence Type" htmlFor="pp-lic-type">
                <input
                  id="pp-lic-type"
                  type="text"
                  value={form.licenceType}
                  onChange={handleChange('licenceType')}
                  className={inputClassName}
                />
              </FormField>
              <FormField
                label="Licence Validity Information"
                htmlFor="pp-lic-validity"
              >
                <input
                  id="pp-lic-validity"
                  type="text"
                  value={form.licenceValidity}
                  onChange={handleChange('licenceValidity')}
                  placeholder="e.g., 01 Apr 2024 – 31 Mar 2029"
                  className={inputClassName}
                />
              </FormField>
            </div>
          )}
        </Panel>

        {/* C. Address Information */}
        <Panel
          title="C. Address Information"
          subtitle="Registered retail premises address"
        >
          {!editing ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-canvas p-4 sm:col-span-2">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-coral">
                  <MapPin className="h-3.5 w-3.5" />
                  Complete Address
                </p>
                <p className="mt-1.5 text-sm font-extrabold text-ink">
                  {pharmacyProfile.address}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                  City
                </p>
                <p className="mt-1.5 text-sm font-extrabold text-ink">
                  {pharmacyProfile.city}
                </p>
              </div>
              <div className="rounded-2xl bg-canvas p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                  State &amp; Pincode
                </p>
                <p className="mt-1.5 text-sm font-extrabold text-ink">
                  {pharmacyProfile.state} — {pharmacyProfile.pincode}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2 lg:col-span-4">
                <FormField
                  label="Complete Address"
                  htmlFor="pp-addr"
                  required
                  error={errors.address}
                >
                  <input
                    id="pp-addr"
                    type="text"
                    value={form.address}
                    onChange={handleChange('address')}
                    className={
                      errors.address ? inputErrorClassName : inputClassName
                    }
                  />
                </FormField>
              </div>
              <div className="sm:col-span-2">
                <FormField
                  label="City / Locality"
                  htmlFor="pp-city"
                  required
                  error={errors.city}
                >
                  <input
                    id="pp-city"
                    type="text"
                    value={form.city}
                    onChange={handleChange('city')}
                    className={errors.city ? inputErrorClassName : inputClassName}
                  />
                </FormField>
              </div>
              <FormField
                label="State"
                htmlFor="pp-state"
                required
                error={errors.state}
              >
                <input
                  id="pp-state"
                  type="text"
                  value={form.state}
                  onChange={handleChange('state')}
                  className={
                    errors.state ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>
              <FormField
                label="Pincode"
                htmlFor="pp-pin"
                required
                error={errors.pincode}
              >
                <input
                  id="pp-pin"
                  type="text"
                  value={form.pincode}
                  onChange={handleChange('pincode')}
                  className={
                    errors.pincode ? inputErrorClassName : inputClassName
                  }
                />
              </FormField>
            </div>
          )}
        </Panel>
      </form>
    </div>
  );
}
