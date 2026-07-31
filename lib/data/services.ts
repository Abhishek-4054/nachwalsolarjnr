export type Service = {
  slug: string;
  title: string;
  category: "install" | "care";
  summary: string;
  points: string[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: "residential-solar",
    title: "Residential Solar",
    category: "install",
    summary:
      "Rooftop solar systems sized for Himachal homes, engineered to cut your monthly electricity bill down to near zero.",
    points: [
      "Custom system sizing based on roof area and consumption",
      "PM Surya Ghar Yojana subsidy paperwork handled for you",
      "On-grid, off-grid and hybrid configurations",
    ],
    icon: "Home",
  },
  {
    slug: "commercial-solar",
    title: "Commercial Solar",
    category: "install",
    summary:
      "Reduce operating costs for shops, hotels and offices across Mandi district with a solar system built for business loads.",
    points: [
      "Load audits for commercial electricity connections",
      "Faster payback with accelerated depreciation guidance",
      "Minimal downtime installation, scheduled around business hours",
    ],
    icon: "Building2",
  },
  {
    slug: "industrial-solar",
    title: "Industrial Solar",
    category: "install",
    summary:
      "Large-capacity ground-mount and rooftop solar plants for factories, cold storage units and processing units.",
    points: [
      "Capacity planning from 50 kW to multi-MW plants",
      "Structural and electrical safety compliance",
      "Dedicated project manager for industrial rollouts",
    ],
    icon: "Factory",
  },
  {
    slug: "solar-water-pumps",
    title: "Solar Water Pumps",
    category: "install",
    summary:
      "PM-KUSUM aligned solar pumping systems for farms and orchards in the hills, with no diesel or grid dependency.",
    points: [
      "Submersible and surface pump options",
      "Suited for terraced and hillside farmland",
      "Government scheme guidance for agricultural pumps",
    ],
    icon: "Droplets",
  },
  {
    slug: "solar-street-lights",
    title: "Solar Street Lights",
    category: "install",
    summary:
      "Autonomous solar street lighting for panchayats, colonies and private roads with dusk-to-dawn sensors.",
    points: [
      "Integrated battery and panel, no separate wiring needed",
      "Built for hill weather and low winter sunlight",
      "Bulk pricing for municipal and society projects",
    ],
    icon: "Lamp",
  },
  {
    slug: "net-metering",
    title: "Net Metering",
    category: "install",
    summary:
      "Complete assistance in getting your bi-directional meter approved with HPSEBL so surplus units credit your bill.",
    points: [
      "Application filing with the local electricity board",
      "Site inspection coordination",
      "Meter commissioning and unit tracking guidance",
    ],
    icon: "Gauge",
  },
  {
    slug: "installation",
    title: "Installation",
    category: "care",
    summary:
      "End-to-end installation by certified technicians, from structure mounting to final grid synchronisation.",
    points: [
      "Roof structural assessment before mounting",
      "Certified electricians for wiring and earthing",
      "Commissioning report shared after handover",
    ],
    icon: "Wrench",
  },
  {
    slug: "maintenance",
    title: "Maintenance",
    category: "care",
    summary:
      "Scheduled preventive maintenance to keep your system performing at peak generation year-round.",
    points: [
      "Bi-annual inspection visits",
      "Inverter health and firmware checks",
      "Performance reports with generation trends",
    ],
    icon: "Settings2",
  },
  {
    slug: "cleaning",
    title: "Panel Cleaning",
    category: "care",
    summary:
      "Dust, pollen and hill fog reduce output over time. Regular cleaning restores your system's full efficiency.",
    points: [
      "Soft-wash cleaning safe for panel coatings",
      "Recommended before and after monsoon season",
      "Available as one-time or AMC-included service",
    ],
    icon: "Sparkles",
  },
  {
    slug: "amc",
    title: "Annual Maintenance Contracts",
    category: "care",
    summary:
      "A single AMC plan covering cleaning, inspection, and priority breakdown support for complete peace of mind.",
    points: [
      "Fixed annual cost, no surprise call-out charges",
      "Priority response within 48 hours",
      "Available for residential and commercial systems",
    ],
    icon: "ShieldCheck",
  },
  {
    slug: "repairs",
    title: "Repairs & Troubleshooting",
    category: "care",
    summary:
      "Inverter faults, wiring issues or generation drops — our technicians diagnose and fix issues quickly.",
    points: [
      "Remote monitoring diagnostics where available",
      "Genuine spare parts and manufacturer-approved fixes",
      "Support for systems installed by other vendors too",
    ],
    icon: "Hammer",
  },
  {
    slug: "government-subsidy-assistance",
    title: "Government Subsidy Assistance",
    category: "care",
    summary:
      "We manage your PM Surya Ghar Yojana application end-to-end, from registration to subsidy disbursal tracking.",
    points: [
      "Application filing on the national portal",
      "Document collection and DISCOM coordination",
      "Status updates until subsidy credit",
    ],
    icon: "FileCheck2",
  },
];
