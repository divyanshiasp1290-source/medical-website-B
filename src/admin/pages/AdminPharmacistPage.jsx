import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck,
  Award,
  Phone,
  Pencil,
  Plus,
  Upload,
  Save,
  Trash2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import pharmacistFallbackImg from '../../assets/images/pharmacist-profile.jpg';
import { usePharmacyStore } from '../../context/PharmacyStoreContext';
import {
  Panel,
  ModalShell,
  ConfirmDialog,
  EmptyState,
  FormField,
  inputClassName,
  inputErrorClassName,
} from '../components/AdminUI';

const EMPTY_FORM = {
  photo: pharmacistFallbackImg,
  fullName: '',
  registrationNumber: '',
  qualification: '',
  contactInfo: '',
};

export function AdminPharmacistPage() {
  const { pharmacist, savePharmacist, removePharmacist, pharmacyProfile } =
    usePharmacyStore();

  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | null
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmRemove, setConfirmRemove] = useState(false);

  const fileInputRef = useRef(null);
  const quickPhotoRef = useRef(null);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setModalMode('add');
  };

  const openEdit = () => {
    if (!pharmacist) return;
    setForm({
      photo: pharmacist.photo || pharmacistFallbackImg,
      fullName: pharmacist.fullName,
      registrationNumber: pharmacist.registrationNumber,
      qualification: pharmacist.qualification,
      contactInfo: pharmacist.contactInfo || '',
    });
    setErrors({});
    setModalMode('edit');
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const readImageFile = (file, onLoad) => {
    if (!file || !file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Please choose a valid image file (JPG, PNG, or WebP).',
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoad(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuickPhotoUpdate = (e) => {
    const file = e.target.files?.[0];
    if (!file || !pharmacist) return;
    readImageFile(file, (dataUrl) => {
      savePharmacist({ ...pharmacist, photo: dataUrl });
    });
  };

  const handleModalPhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readImageFile(file, (dataUrl) => {
      setForm((prev) => ({ ...prev, photo: dataUrl }));
      setErrors((prev) => ({ ...prev, photo: '' }));
    });
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.registrationNumber.trim())
      next.registrationNumber = 'Registration number is required.';
    if (!form.qualification.trim())
      next.qualification = 'Qualification is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    savePharmacist({
      photo: form.photo || pharmacistFallbackImg,
      fullName: form.fullName.trim(),
      registrationNumber: form.registrationNumber.trim(),
      qualification: form.qualification.trim(),
      contactInfo: form.contactInfo.trim(),
    });
    setModalMode(null);
  };

  return (
    <div className="space-y-6">
      {!pharmacist ? (
        <Panel>
          <EmptyState
            icon={UserCheck}
            title="No Pharmacist Profile Added"
            description="Add the supervising registered pharmacist's photograph, name, registration number, and qualification so it appears on the public Licence & Pharmacist page."
            action={
              <button
                type="button"
                onClick={openAdd}
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
              >
                <Plus className="h-4 w-4" />
                Add Pharmacist
              </button>
            }
          />
        </Panel>
      ) : (
        <div className="overflow-hidden rounded-[26px] border border-[#C6EADB] bg-gradient-to-br from-mint/65 via-[#F2FBF7] to-white shadow-[var(--shadow-card)]">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D2EFE3] px-6 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal text-white shadow-sm">
                <UserCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-ink sm:text-lg">
                  Registered Pharmacist Profile
                </h2>
                <p className="text-xs font-medium text-ink-muted">
                  Synced with {pharmacyProfile.name} public Licence page
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/licence"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBECE0] bg-white px-3.5 py-2 text-xs font-bold text-teal-dark hover:bg-mint-soft"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Public Page
              </Link>
              <button
                type="button"
                onClick={openEdit}
                className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Pharmacist
              </button>
              <button
                type="button"
                onClick={() => setConfirmRemove(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C2B8] bg-white px-3.5 py-2 text-xs font-bold text-[#B53D3E] hover:bg-peach-soft"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col items-center lg:col-span-4 lg:items-start">
              <div className="w-full max-w-[240px] overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-lg">
                <img
                  src={pharmacist.photo}
                  alt={pharmacist.fullName}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <input
                ref={quickPhotoRef}
                type="file"
                accept="image/*"
                onChange={handleQuickPhotoUpdate}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => quickPhotoRef.current?.click()}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-royal-purple shadow-sm transition-colors hover:bg-lavender-soft"
              >
                <Upload className="h-3.5 w-3.5" />
                Update Photograph
              </button>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-teal-dark shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Active Registered Pharmacist
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
                  {pharmacist.fullName}
                </h3>
                <p className="mt-1 text-sm font-bold text-teal-dark">
                  {pharmacist.qualification}
                </p>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Registration Number
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-ink">
                    {pharmacist.registrationNumber}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    <Award className="h-3.5 w-3.5 text-royal-purple" />
                    Qualification
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-ink">
                    {pharmacist.qualification}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DCEFE7] bg-white p-4 sm:col-span-2">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    <Phone className="h-3.5 w-3.5 text-teal" />
                    Contact Information
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {pharmacist.contactInfo || 'Not provided'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Pharmacist Modal */}
      <ModalShell
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === 'add' ? 'Add Pharmacist' : 'Edit Pharmacist Details'}
        subtitle="Changes automatically sync with the public Licence & Pharmacist page."
        maxWidth="max-w-xl"
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalMode(null)}
              className="rounded-full border border-[#E4DFF3] bg-white px-4 py-2 text-xs font-bold text-ink-muted hover:bg-lavender-soft hover:text-royal-purple"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="pharmacist-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-royal-purple px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-deep-purple"
            >
              <Save className="h-3.5 w-3.5" />
              {modalMode === 'add' ? 'Add Pharmacist' : 'Save Changes'}
            </button>
          </>
        }
      >
        <form
          id="pharmacist-form"
          onSubmit={handleSubmit}
          className="space-y-4"
          noValidate
        >
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#EAE6F6] bg-canvas p-4">
            <img
              src={form.photo}
              alt="Pharmacist preview"
              className="h-24 w-20 rounded-2xl border-2 border-white object-cover object-top shadow-sm"
            />
            <div>
              <p className="text-xs font-extrabold text-ink">Photograph</p>
              <p className="text-[11px] text-ink-soft">
                Upload a portrait photo (JPG, PNG, WebP).
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleModalPhotoSelect}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-lavender px-3.5 py-1.5 text-[11px] font-bold text-royal-purple hover:bg-[#DDD6FF]"
              >
                <Upload className="h-3.5 w-3.5" />
                Choose Photo
              </button>
              {errors.photo && (
                <p className="mt-1 text-xs font-semibold text-[#B53D3E]">
                  {errors.photo}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Full Name"
              htmlFor="ph-name"
              required
              error={errors.fullName}
            >
              <input
                id="ph-name"
                type="text"
                value={form.fullName}
                onChange={handleChange('fullName')}
                placeholder="e.g., Dr. Ananya Kulkarni"
                className={
                  errors.fullName ? inputErrorClassName : inputClassName
                }
              />
            </FormField>

            <FormField
              label="Registration Number"
              htmlFor="ph-reg"
              required
              error={errors.registrationNumber}
            >
              <input
                id="ph-reg"
                type="text"
                value={form.registrationNumber}
                onChange={handleChange('registrationNumber')}
                placeholder="e.g., KSPC-48219-A"
                className={
                  errors.registrationNumber
                    ? inputErrorClassName
                    : inputClassName
                }
              />
            </FormField>

            <FormField
              label="Qualification"
              htmlFor="ph-qual"
              required
              error={errors.qualification}
            >
              <input
                id="ph-qual"
                type="text"
                value={form.qualification}
                onChange={handleChange('qualification')}
                placeholder="e.g., B.Pharm"
                className={
                  errors.qualification ? inputErrorClassName : inputClassName
                }
              />
            </FormField>

            <FormField
              label="Contact Information"
              htmlFor="ph-contact"
              hint="Optional"
            >
              <input
                id="ph-contact"
                type="text"
                value={form.contactInfo}
                onChange={handleChange('contactInfo')}
                placeholder="Phone or email"
                className={inputClassName}
              />
            </FormField>
          </div>
        </form>
      </ModalShell>

      <ConfirmDialog
        open={confirmRemove}
        title="Remove Pharmacist Profile"
        message="Remove the current pharmacist profile? The page will switch to its empty state and you can add a pharmacist anytime."
        confirmLabel="Remove Pharmacist"
        onCancel={() => setConfirmRemove(false)}
        onConfirm={() => {
          removePharmacist();
          setConfirmRemove(false);
        }}
      />
    </div>
  );
}
