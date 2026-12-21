export const SITE_URL = "https://painfixphysiotherapy.com";

export const WHATSAPP_URL = "https://wa.me/923143039582";
export const PHONE_DISPLAY = "0314-3039582";
export const PHONE_TEL = "tel:+923143039582";

// Primary CTA: WhatsApp consultation link with a friendly prefilled message.
export const WHATSAPP_CONSULT_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hi PainFix Physiotherapy, I'd like a consultation. Can you help me with my condition?",
)}`;
export const EMAIL = "painfixphysiotherapy@gmail.com";
export const EMAIL_HREF = "mailto:painfixphysiotherapy@gmail.com";

// Clinic opening hours (used across pages + schema)
export const OPENING_HOURS = [
  { days: "Monday – Saturday", time: "11:00 AM – 4:00 PM" },
  { days: "Sunday", time: "By Appointment" },
];

// Calendly scheduling link for PainFix Physiotherapy Clinic.
// Base scheduling page — opens the clinic's booking flow.

export const CALENDLY_URL = "https://calendly.com/zainimirza30396";

// Google Business Profile — review + profile links (NAP consistency)
export const GOOGLE_REVIEW_URL = "https://g.page/r/Cc48O8FLSLh3EBE/review";
// Public Google Maps business profile (also used for "View all reviews")
export const GOOGLE_BUSINESS_PROFILE_URL = "https://maps.google.com/?cid=8626724576429817038";

// Exact clinic location on Google Maps
export const CLINIC_NAME = "PainFix Physiotherapy Clinic";
export const CLINIC_ADDRESS =
  "Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony, Multan, Punjab, Pakistan";
// Multi-line address lines for display
export const CLINIC_ADDRESS_LINES = [
  "Usman Raja Market,",
  "Near Khair Ul Maarif School,",
  "Shalimar Colony,",
  "Multan, Punjab, Pakistan",
];
// Verified Google Maps Place ID for PainFix Physiotherapy Clinic, Multan.
export const GOOGLE_MAPS_PLACE_ID = "ChIJhSmMfwDrPDkRzjw7wUtIuHc";
// Open the exact business listing rather than a broad address/keyword search.
export const MAP_PLACE_URL = `https://www.google.com/maps/search/?api=1&query=PainFix+Physiotherapy+Clinic&query_place_id=${GOOGLE_MAPS_PLACE_ID}`;
// Route directly to the verified Google Maps business listing.
export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=PainFix+Physiotherapy+Clinic&destination_place_id=${GOOGLE_MAPS_PLACE_ID}`;
// Embed the clinic's existing Google Business Profile CID so the map opens on
// the exact business pin/listing instead of a text-only location search.
export const MAP_EMBED_URL = "https://maps.google.com/maps?cid=8626724576429817038&output=embed";

// Social media profiles
export const SOCIAL_LINKS = {
  facebook: {
    url: "https://facebook.com/painfixphysiotherapy1",
    username: "painfixphysiotherapy1",
  },
  instagram: {
    url: "https://instagram.com/painfixphysiotherapy_",
    username: "painfixphysiotherapy_",
  },
  tiktok: {
    url: "https://tiktok.com/@painfixphysiotherapy",
    username: "@painfixphysiotherapy",
  },
  linkedin: {
    url: "https://www.linkedin.com/company/painfix-physiotherapy-clinic1/",
    username: "PainFix Physiotherapy Clinic",
  },
  youtube: {
    url: "https://www.youtube.com/@painfixphysiotherapy1",
    username: "@painfixphysiotherapy1",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "Home Visits", href: "/home-visit" },
  { label: "Our Team", href: "/our-team" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Book an Appointment", href: "/book-appointment" },
];

// Route-based navigation used across all inner pages (type-safe TanStack routes).
export const SITE_NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Conditions", to: "/conditions" },
  { label: "Home Visit", to: "/home-visit" },
  { label: "Our Team", to: "/our-team" },
  { label: "Blog", to: "/blog" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
  { label: "Book Appointment", to: "/book-appointment" },
] as const;

// Footer patient-resource links.
export const RESOURCE_NAV = [
  { label: "FAQ", to: "/faq" },
  { label: "Patient Education", to: "/patient-education" },
  { label: "Recovery Guides", to: "/recovery-guides" },
  { label: "Blog", to: "/blog" },
] as const;

// ── Primary navigation dropdowns ───────────────────────────────────────────
// Items with `to === "/services/$slug"` (or "/conditions/$slug") are dynamic
// route params rendered via <Link params>. All other `to` values are concrete
// static routes. `desc` powers the premium dropdown subtitles.
export const SERVICES_MENU = [
  { label: "Physiotherapy", to: "/services", desc: "Full range of evidence-based care" },
  {
    label: "Manual Therapy",
    to: "/services/$slug",
    slug: "manual-therapy",
    desc: "Hands-on joint & soft-tissue work",
  },
  {
    label: "Exercise Therapy",
    to: "/services/$slug",
    slug: "exercise-therapy",
    desc: "Targeted movement & strengthening",
  },
  {
    label: "Home Physiotherapy",
    to: "/home-visit",
    desc: "Expert care at your doorstep",
  },
  {
    label: "Dry Needling",
    to: "/services/$slug",
    slug: "dry-needling",
    desc: "Targeted needling as an adjunct to rehabilitation",
  },
  {
    label: "Acupuncture",
    to: "/services/$slug",
    slug: "acupuncture",
    desc: "Optional adjunct for selected pain presentations",
  },
  {
    label: "Hijama Therapy",
    to: "/services/$slug",
    slug: "hijama-cupping-therapy",
    desc: "Cupping therapy for pain relief",
  },
  { label: "Diet & Nutrition", to: "/diet-nutrition", desc: "Personalised nutrition guidance" },
  {
    label: "Personalised Fitness & Rehabilitation",
    to: "/fitness-rehabilitation",
    desc: "Guided strength & recovery programs",
  },
] as const;

export const CONDITIONS_MENU = [
  { label: "Back Pain", to: "/conditions/$slug", slug: "back-pain" },
  { label: "Neck Pain", to: "/conditions/$slug", slug: "neck-pain" },
  { label: "Sciatica", to: "/conditions/$slug", slug: "sciatica" },
  { label: "Knee Pain", to: "/conditions/$slug", slug: "knee-pain" },
  { label: "Frozen Shoulder", to: "/conditions/$slug", slug: "frozen-shoulder" },
  { label: "Heel Pain", to: "/conditions/$slug", slug: "plantar-fasciitis" },
  { label: "Arthritis", to: "/conditions/$slug", slug: "osteoarthritis" },
  { label: "Sports Injury", to: "/conditions/$slug", slug: "sports-injuries" },
  { label: "Stroke Rehabilitation", to: "/conditions/$slug", slug: "stroke-rehabilitation" },
  { label: "Cervical Radiculopathy", to: "/conditions/$slug", slug: "cervical-radiculopathy" },
] as const;
