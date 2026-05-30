import surfaceLiving from "../assets/services/surface-living.jpg";
import surfaceBedroom from "../assets/services/surface-bedroom.jpg";
import surfaceDining from "../assets/services/surface-dining.jpg";
import surfaceOffice from "../assets/services/surface-office.jpg";
import surfaceTerrace from "../assets/services/surface-terrace.jpg";
import surfaceIndustrial from "../assets/services/surface-industrial.jpg";

export const brands = [
  { name: "Asian Paints" },
  { name: "Birla Opus" },
  { name: "Berger" },
  { name: "Nerolac" },
];

export const surfaces = [
  { label: "Living Rooms", image: surfaceLiving },
  { label: "Bedrooms", image: surfaceBedroom },
  { label: "Dining Areas", image: surfaceDining },
  { label: "Offices", image: surfaceOffice },
  { label: "Terraces", image: surfaceTerrace },
  { label: "Industrial Floors", image: surfaceIndustrial },
];

export const process = [
  {
    step: "01",
    title: "Consult",
    desc: "Free site visit, surface analysis and a written quotation — no obligations, no surprises.",
  },
  {
    step: "02",
    title: "Specify",
    desc: "We propose materials, finishes and tiered pricing tuned to the surface, climate and budget.",
  },
  {
    step: "03",
    title: "Prepare",
    desc: "Surface preparation: cleaning, crack filling, primer. The unsexy work that makes everything last.",
  },
  {
    step: "04",
    title: "Apply",
    desc: "Trained crew applies premium coats with attention to drying times, weather windows and detailing.",
  },
  {
    step: "05",
    title: "Inspect",
    desc: "Quality check across every wall and edge. We don't leave until you've signed off.",
  },
  {
    step: "06",
    title: "Protect",
    desc: "Long-term protection plan and after-care so the finish stays as fresh as day one.",
  },
];

export const valuePromises = [
  { label: "Quality You Can Trust", body: "Premium materials sourced from Asian Paints, Berger, Birla Opus & Nerolac." },
  { label: "Solutions That Last", body: "Long-lasting protection backed by clear pricing tiers and written estimates." },
  { label: "Finishes That Impress", body: "Designer textures, metallics and stuccos applied by trained craftsmen." },
  { label: "Support That Cares", body: "Direct line to the founder, instant response and after-care for every project." },
];

// Brochure-supported value pillars (no fabricated numbers).
export const stats = [
  { label: "Premium Materials", body: "Asian Paints · Birla Opus · Berger · Nerolac" },
  { label: "Expert Workmanship", body: "Trained crews and senior foremen on every site." },
  { label: "100% Leak-Free", body: "Written assurance on every waterproofing project." },
  { label: "On-Time Delivery", body: "Schedules honoured. Site cleaned. Client signed off." },
];
