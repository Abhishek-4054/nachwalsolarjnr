export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  warranty: string;
  image: string;
};

export const products: Product[] = [
  {
    slug: "monocrystalline-solar-panels",
    name: "Monocrystalline Solar Panels",
    category: "Solar Panels",
    description:
      "High-efficiency mono PERC panels that generate more power per square foot, ideal for limited hill-home rooftops.",
    features: [
      "Up to 21.5% module efficiency",
      "Anti-reflective glass for low-light hill weather",
      "Wind and snow load rated frames",
    ],
    warranty: "12-year product, 25-year linear performance warranty",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "polycrystalline-solar-panels",
    name: "Polycrystalline Solar Panels",
    category: "Solar Panels",
    description:
      "A dependable, budget-friendly panel option for larger rooftops and ground-mount installations.",
    features: [
      "Proven, cost-effective silicon technology",
      "Strong performance in cooler hill climates",
      "Widely available spares and replacements",
    ],
    warranty: "10-year product, 25-year linear performance warranty",
    image:
      "https://images.unsplash.com/photo-1592833167665-ebf9a90598b8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "hybrid-inverters",
    name: "Hybrid Inverters",
    category: "Hybrid Inverters",
    description:
      "Run on solar during the day and switch seamlessly to battery backup during Himachal's frequent winter outages.",
    features: [
      "Battery-ready with MPPT charge control",
      "Automatic grid-to-battery switchover",
      "App-based generation monitoring",
    ],
    warranty: "5-year standard warranty, extendable to 10 years",
    image:
      "https://images.unsplash.com/photo-1611365892117-baa0dd7f7f8a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "on-grid-inverters",
    name: "On-Grid Inverters",
    category: "On Grid Inverters",
    description:
      "The most cost-effective choice for homes with a stable grid connection looking to maximise bill savings.",
    features: [
      "High conversion efficiency above 97%",
      "Compatible with net-metering setups",
      "Compact wall-mount design",
    ],
    warranty: "5-year standard warranty",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "off-grid-inverters",
    name: "Off-Grid Inverters",
    category: "Off Grid Inverters",
    description:
      "Complete independence from the grid for remote homes, farmhouses and orchards in interior Himachal.",
    features: [
      "Built-in battery charge controller",
      "Pure sine wave output for sensitive appliances",
      "Reliable performance in remote, low-grid areas",
    ],
    warranty: "5-year standard warranty",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "solar-batteries",
    name: "Solar Batteries",
    category: "Solar Batteries",
    description:
      "Lithium and tubular battery options to store surplus solar power for use after sunset or during outages.",
    features: [
      "Deep discharge cycle life",
      "Low maintenance, sealed options available",
      "Sized to match your daily backup needs",
    ],
    warranty: "3 to 8 years depending on battery type",
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "mounting-structures",
    name: "Mounting Structures",
    category: "Structures",
    description:
      "Hot-dip galvanised structures engineered to withstand hill winds, snow load and monsoon rainfall.",
    features: [
      "Corrosion-resistant galvanised steel",
      "Adjustable tilt for optimal sun angle",
      "Sloped-roof and ground-mount variants",
    ],
    warranty: "10-year structural warranty",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "solar-accessories",
    name: "Solar Accessories",
    category: "Accessories",
    description:
      "DC/AC cables, junction boxes, earthing kits and lightning arrestors — the essentials that keep your system safe.",
    features: [
      "UV-resistant, fire-retardant DC cabling",
      "IP65-rated junction boxes",
      "Complete earthing and lightning protection kits",
    ],
    warranty: "As per manufacturer terms",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "ev-chargers",
    name: "EV Chargers",
    category: "EV Chargers",
    description:
      "Home EV charging points that can be paired directly with your rooftop solar system for cleaner commutes.",
    features: [
      "Solar-compatible smart charging",
      "Type-2 connector, app-based scheduling",
      "Safe installation with dedicated circuit protection",
    ],
    warranty: "2-year warranty",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200&auto=format&fit=crop",
  },
];
