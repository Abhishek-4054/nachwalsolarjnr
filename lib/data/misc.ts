export type Review = {
  name: string;
  location: string;
  rating: number;
  text: string;
  systemSize: string;
};

export const reviews: Review[] = [
  {
    name: "Rajesh Thakur",
    location: "Joginder Nagar, Mandi",
    rating: 5,
    text: "Nachwal Solar Agency handled everything from the subsidy paperwork to the final net meter. Our electricity bill dropped noticeably from the very first month.",
    systemSize: "3 kW Residential",
  },
  {
    name: "Sunita Sharma",
    location: "Sarkaghat, Mandi",
    rating: 5,
    text: "Very professional team. They explained the PM Surya Ghar Yojana process clearly and kept us updated at every step of the application.",
    systemSize: "2 kW Residential",
  },
  {
    name: "Vikram Chauhan",
    location: "Padhar, Mandi",
    rating: 4,
    text: "Installation was quick and clean. It has been over a year now and the system is performing exactly as promised, even through the winter months.",
    systemSize: "5 kW Residential",
  },
  {
    name: "Anita Devi",
    location: "Jogindernagar, Mandi",
    rating: 5,
    text: "We got a hotel rooftop system installed for our small guesthouse. Good guidance on sizing and the team was responsive to our questions throughout.",
    systemSize: "10 kW Commercial",
  },
  {
    name: "Deepak Kumar",
    location: "Baijnath, Kangra",
    rating: 5,
    text: "Solar water pump for our orchard has been a game changer, no more diesel costs during irrigation season. Solid installation work.",
    systemSize: "Solar Water Pump",
  },
  {
    name: "Meena Kumari",
    location: "Sundernagar, Mandi",
    rating: 4,
    text: "Good experience overall. Cleaning and maintenance visits happen on schedule and the team is easy to reach on WhatsApp for quick questions.",
    systemSize: "3 kW Residential + AMC",
  },
];

export type Project = {
  location: string;
  capacity: string;
  customerType: string;
  savings: string;
  image: string;
};

export const projects: Project[] = [
  {
    location: "Joginder Nagar, Mandi",
    capacity: "3 kW",
    customerType: "Residential",
    savings: "Up to ₹2,800/month",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    location: "Sarkaghat, Mandi",
    capacity: "5 kW",
    customerType: "Residential",
    savings: "Up to ₹4,600/month",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    location: "Sundernagar, Mandi",
    capacity: "10 kW",
    customerType: "Commercial",
    savings: "Up to ₹9,200/month",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop",
  },
  {
    location: "Padhar, Mandi",
    capacity: "25 kW",
    customerType: "Industrial",
    savings: "Up to ₹22,000/month",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    location: "Baijnath, Kangra",
    capacity: "5 HP",
    customerType: "Solar Water Pump",
    savings: "Zero diesel cost",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    location: "Jogindernagar Market",
    capacity: "40 x Units",
    customerType: "Solar Street Lights",
    savings: "Zero grid dependency",
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=1200&auto=format&fit=crop",
  },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1592833167665-ebf9a90598b8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611365892117-baa0dd7f7f8a?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop",
];

export const brands = [
  "Waaree",
  "Adani Solar",
  "Tata Power Solar",
  "Luminous",
  "Exide",
  "Livguard",
];

export const whyChooseUs = [
  {
    title: "Certified Engineers",
    description: "Every installation is designed and supervised by trained solar engineers.",
    icon: "GraduationCap",
  },
  {
    title: "Premium Brands",
    description: "We install only tested panels, inverters and batteries from trusted manufacturers.",
    icon: "BadgeCheck",
  },
  {
    title: "Subsidy Support",
    description: "Full PM Surya Ghar Yojana application handling, start to finish.",
    icon: "FileCheck2",
  },
  {
    title: "Professional Installation",
    description: "Clean, safe and code-compliant installation by trained technicians.",
    icon: "HardHat",
  },
  {
    title: "Strong Warranty",
    description: "Manufacturer product warranty plus our own workmanship coverage.",
    icon: "ShieldCheck",
  },
  {
    title: "After-Sales Service",
    description: "AMC plans and responsive support long after your system is commissioned.",
    icon: "Headset",
  },
  {
    title: "Fast Support",
    description: "Reach us instantly on WhatsApp or phone for any query or service request.",
    icon: "Zap",
  },
];

// Solar calculator constants (client-side only, no backend)
export const CALCULATOR_STATES = [
  "Himachal Pradesh",
  "Punjab",
  "Haryana",
  "Delhi",
  "Uttar Pradesh",
  "Uttarakhand",
  "Rajasthan",
  "Chandigarh",
  "Other",
] as const;

export const ROOF_TYPES = [
  { value: "rcc", label: "RCC Flat Roof" },
  { value: "sloped-tin", label: "Sloped Tin/Metal Roof" },
  { value: "sloped-tile", label: "Sloped Tile Roof" },
  { value: "ground", label: "Open Ground / Land" },
] as const;

// Average units consumed per rupee of bill (approx slab-based blended rate)
export const AVG_UNIT_RATE = 7.2; // INR per unit, blended slab estimate
export const UNITS_PER_KW_PER_MONTH = 120; // avg monthly generation per kW installed (hill-adjusted)
export const COST_PER_KW = 65000; // approx turnkey cost per kW before subsidy (INR)
export const SUBSIDY_SLABS = [
  { maxKw: 2, ratePerKw: 30000, flat: 0 },
  { maxKw: 3, ratePerKw: 18000, flat: 60000 },
  { maxKw: Infinity, ratePerKw: 0, flat: 78000 },
];
