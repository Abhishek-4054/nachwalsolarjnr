export const siteConfig = {
  name: "Nachwal Solar Agency",
  shortName: "Nachwal Solar",
  legacyName: "Nachwal Enterprises",
  foundedYear: 2012,
  tagline: "Powering Himachal, One Rooftop at a Time",
  description:
    "Nachwal Solar Agency is Mandi district's trusted solar EPC partner, delivering PM Surya Ghar Yojana installations, rooftop solar, and net-metering solutions across Joginder Nagar and Himachal Pradesh since 2012.",
  url: "https://www.nachwalsolar.in",
  ogImage: "/og/nachwal-solar-og.jpg",
  phone: "+91 9817480640",
  phoneRaw: "919817480640",
  whatsapp: "919817480640",
  email: "nachwalsolar@gmail.com",
  address: {
    line1: "Sarkaghat Road, Near Railway Station",
    locality: "Joginder Nagar",
    district: "Mandi",
    state: "Himachal Pradesh",
    pin: "175015",
    country: "IN",
    full: "Sarkaghat Road, Near Railway Station, Joginder Nagar, Mandi, Himachal Pradesh - 175015",
  },
  geo: {
    lat: 31.9887,
    lng: 76.7916,
  },
  mapEmbedSrc:
    "https://www.google.com/maps?q=Joginder+Nagar,+Mandi,+Himachal+Pradesh+175015&output=embed",
  officeHours: [
    { day: "Monday - Saturday", hours: "9:00 AM - 6:30 PM" },
    { day: "Sunday", hours: "10:00 AM - 2:00 PM (By Appointment)" },
  ],
  socials: {
    facebook: "https://www.facebook.com/p/Nachwal-Solar-Agency-100048519535930/",
    justdial:
      "https://www.justdial.com/Mandi/Nachwal-Enterprises-Near-Railway-Station-Joginder-Nagar/9999P1905-1905-171025132651-V1Q2_BZDET",
  },
  stats: {
    happyCustomers: 1250,
    installations: 940,
    yearsExperience: new Date().getFullYear() - 2012,
    totalKwInstalled: 5600,
    googleRating: 4.8,
    googleReviews: 41,
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "PM Surya Ghar", href: "/pm-surya-ghar-yojana" },
  { label: "Calculator", href: "/solar-calculator" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQs", href: "/faqs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsapp}?text=${encoded}`;
}

export function buildCallLink() {
  return `tel:${siteConfig.phone.replace(/\s/g, "")}`;
}
