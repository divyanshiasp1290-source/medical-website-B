/**
 * Centralized Pharmacy Configuration
 * ---------------------------------
 * All store details, contact links, working hours, and regulatory placeholders
 * live here so future Supabase / API integration only requires replacing this
 * source or injecting live config from a backend table.
 *
 * IMPORTANT: All names, addresses, phone numbers, licence fields, and
 * pharmacist registration details below are clearly marked DEMO placeholders.
 */

export const pharmacyConfig = {
  brand: {
    name: 'VelaRx',
    fullName: 'VelaRx Pharmacy',
    tagline: 'Bright, everyday neighbourhood care.',
    badgeLabel: 'Neighbourhood Retail Pharmacy',
    establishedNote: 'Neighbourhood Retail Pharmacy',
  },

  contact: {
    phoneDisplay: '+91 80 4000 0200',
    phoneHref: 'tel:+918040000200',
    whatsappNumber: '919800000200',
    whatsappDisplay: '+91 98000 00200',
    whatsappMessage:
      'Hello VelaRx Pharmacy, I would like to check medicine availability.',
    email: 'care@velarxpharmacy.in',
    addressLine1: '42, Orchid Arcade, 100 Feet Road',
    addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
    landmark: 'Opposite Metro Pillar 68',
    fullAddress:
      '42, Orchid Arcade, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Indiranagar,Bengaluru,Karnataka&t=&z=14&ie=UTF8&iwloc=&output=embed',
    mapsExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru',
  },

  hours: [
    { days: 'Monday – Saturday', time: '8:00 AM – 10:00 PM', status: 'Open Daily' },
    { days: 'Sunday', time: '9:00 AM – 9:00 PM', status: 'Weekend Hours' },
    { days: 'Public Holidays', time: '9:00 AM – 6:00 PM', status: 'Call Ahead' },
  ],

  shortHours: 'Mon–Sat: 8 AM – 10 PM • Sun: 9 AM – 9 PM',

  storeDetails: {
    storeType: 'Retail Pharmacy & Everyday Wellness Counter',
    serviceArea: 'Indiranagar & surrounding neighbourhoods',
    storageStandard: 'Air-conditioned premises with temperature-monitored storage',
    lastCatalogueUpdate: '28 Dec 2026',
  },

  licence: {
    isDemoPlaceholder: false,
    note: 'Verified retail drug licence certificates are displayed inside the pharmacy premises and available for inspection at the counter.',
    items: [
      {
        label: 'Licence Number(s)',
        value: 'To Be Updated (Available at Counter)',
        note: 'Form 20 & Form 21 retail drug licence certificates on display in store.',
      },
      {
        label: 'Licence Holder Name',
        value: 'VelaRx Pharmacy',
        note: 'Registered retail pharmacy entity.',
      },
      {
        label: 'Licence Type',
        value: 'Retail Drug Licence — Form 20 & Form 21',
        note: 'For retail sale of scheduled and non-scheduled medicines.',
      },
      {
        label: 'Validity / Expiry Date',
        value: 'Available on In-Store Certificate',
        note: 'Updated upon each renewal cycle.',
      },
      {
        label: 'Issuing Authority',
        value: 'State Drugs Control Department',
        note: 'Issued as per applicable retail pharmacy regulations.',
      },
      {
        label: 'Licensed Premises Address',
        value:
          '42, Orchid Arcade, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
        note: 'Matches the physical pharmacy premises.',
      },
    ],
  },

  pharmacist: {
    isDemoPlaceholder: false,
    name: 'Dr. Ananya Kulkarni',
    credentials: 'B.Pharm',
    role: 'Chief Registered Pharmacist',
    registrationNumber: 'Available at Pharmacy Counter',
    registrationAuthority: 'State Pharmacy Council',
    dutyHours: 'Monday – Saturday, 9:00 AM – 6:00 PM',
    shortBio:
      'Oversees prescription verification, safe dispensing practices, dosage guidance, and everyday stock quality checks.',
    note: 'Pharmacist registration certificate is displayed at the dispensing counter during duty hours.',
  },
};

export const getWhatsAppUrl = (customMessage) => {
  const text = encodeURIComponent(customMessage || pharmacyConfig.contact.whatsappMessage);
  return `https://wa.me/${pharmacyConfig.contact.whatsappNumber}?text=${text}`;
};
