export const site = {
  name: "Kaizen Care",
  tagline: "Dental Center",
  address: "3rd Door, 2F 169 CM Recto St., San Julian (Pob), Irosin, Philippines",
  phone: "(+63) 954 148 4097",
  email: "kaizendentalclinic.ph@gmail.com",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Service", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Our Dentists", href: "/#dentists" },
] as const;

export const services = [
  {
    slug: "dental-restoration",
    name: "Dental Restoration",
    blurb: "Repair and restore decayed, damaged, or missing teeth.",
  },
  {
    slug: "oral-prophylaxis",
    name: "Oral Prophylaxis",
    blurb: "Professional cleaning to prevent gum disease and cavities.",
  },
  {
    slug: "tooth-extraction",
    name: "Tooth Extraction",
    blurb: "Safe and gentle removal of problematic teeth.",
  },
  {
    slug: "dental-implant",
    name: "Dental Implant",
    blurb: "Permanent tooth replacement that looks and feels natural.",
  },
] as const;

export const dentists = [
  { name: "Dr. Sarah", role: "Dental Hygienist" },
  { name: "Dr. Juan", role: "Dental Assistant" },
  { name: "Dr. James", role: "Dental Laboratory Technician" },
  { name: "Dr. Mark", role: "Treatment Coordinator" },
] as const;

export const featuredDentists = [
  { name: "Dr. Lebron James", role: "Dental Assistant" },
  { name: "Dr. Stephen Curry", role: "Dentist (General / Specialist)" },
  { name: "Dr. Steve Kerr", role: "Treatment Coordinator" },
] as const;

export const benefits = [
  {
    title: "Experienced & Caring Dentists",
    body: "Our skilled dentists are dedicated to providing compassionate and expert care for patients of all ages.",
  },
  {
    title: "State-of-the-Art Technology",
    body: "We use advanced dental equipment and techniques for the best possible outcomes.",
  },
  {
    title: "Comfortable Environment",
    body: "Our clinic is designed to make your visit as relaxing and pleasant as possible.",
  },
  {
    title: "Comprehensive Services",
    body: "From routine cleanings to advanced dental procedures, we offer a full range of dental services.",
  },
] as const;
