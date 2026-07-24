export const BRAND = {
  name: "ZAZA",
  tagline: "No slips, all style.",
  email: "hello@shopzaza.com",
  instagram: "https://instagram.com/",
};

export const PRODUCTS = [
  {
    id: "roll-on",
    name: "Body Adhesive Roll-on",
    size: "50 ml / 1.7 fl oz",
    blurb: "Glide-on coverage for seams, hems, and everyday hold. Soft finish, zero drama.",
    image: "/images/roll-on-box.png",
  },
  {
    id: "tube",
    name: "Precision Tube",
    size: "30 ml / 1.0 fl oz",
    blurb: "Pinpoint placement for necklines, straps, and those tiny fashion emergencies.",
    image: "/images/product-line.png",
  },
  {
    id: "collection",
    name: "Body Adhesive Collection",
    size: "Roll-on + tube set",
    blurb: "The full kit — ready for nights out, fittings, and everything in between.",
    image: "/images/collection.png",
  },
] as const;

export const USE_CASES = [
  {
    title: "Biker shorts",
    detail: "Keep hems and seams where you styled them — no mid-day adjustments.",
  },
  {
    title: "Bras & straps",
    detail: "Quiet hold for straps and edges that love to wander.",
  },
  {
    title: "Skirts & hems",
    detail: "Wind, walk, dance — your hemline stays intentional.",
  },
] as const;

export const STEPS = [
  { step: "01", title: "Prep", detail: "Clean, dry skin. Skip lotion where you’ll apply." },
  { step: "02", title: "Apply", detail: "A thin line of ZAZA on skin or fabric — less is more." },
  { step: "03", title: "Press", detail: "Hold for a few seconds. Style on. Slip off the list." },
] as const;
