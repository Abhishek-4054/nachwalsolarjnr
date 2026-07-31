export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: { heading: string; body: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "pm-surya-ghar-yojana-complete-guide",
    title: "PM Surya Ghar Yojana: A Complete Guide for Himachal Households",
    excerpt:
      "Everything you need to know about eligibility, subsidy slabs, documents, and the step-by-step application process for the PM Surya Ghar Muft Bijli Yojana.",
    date: "2026-01-12",
    readTime: "7 min read",
    category: "PM Surya Ghar Guide",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        heading: "What the scheme aims to do",
        body: "The PM Surya Ghar Muft Bijli Yojana is a central government initiative to help residential consumers install rooftop solar and reduce their dependence on grid electricity, with the goal of covering a large share of average household consumption through solar generation.",
      },
      {
        heading: "Who can apply",
        body: "Any household with a valid electricity connection and suitable rooftop space can generally apply, provided no subsidy has already been claimed on that connection. Eligibility also depends on roof ownership status and local DISCOM feasibility checks.",
      },
      {
        heading: "How the subsidy is structured",
        body: "Subsidy support is tiered by system capacity, with smaller systems typically receiving proportionally higher support per kW than larger ones, up to a defined capacity cap. Because these slabs are set by the government and can be revised, we recommend confirming current figures with our team before finalising your system size.",
      },
      {
        heading: "Documents you will need",
        body: "Keep your latest electricity bill or consumer number, address and identity proof, and bank account details ready. Our team assists with collecting these and submitting your application on the national portal.",
      },
      {
        heading: "How Nachwal Solar Agency helps",
        body: "From eligibility checks to site survey, application filing, installation, and net-meter coordination with HPSEBL, we manage the entire journey so you only need to make one decision: switching to solar.",
      },
    ],
  },
  {
    slug: "solar-buying-guide-himachal-homes",
    title: "The Smart Buyer's Guide to Choosing a Solar System in Himachal",
    excerpt:
      "Panel type, inverter choice, battery backup, and brand selection — a practical framework for choosing the right solar system for hill homes.",
    date: "2025-12-02",
    readTime: "8 min read",
    category: "Solar Buying Guide",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        heading: "Start with your electricity bill, not the panel brand",
        body: "The right system size comes from your average monthly consumption, not from a fixed package size. Reviewing 6-12 months of bills gives a far more accurate picture than a single high or low month.",
      },
      {
        heading: "Mono vs poly panels for hill installations",
        body: "Monocrystalline panels generate more power per square foot, which matters most when roof space is limited. Polycrystalline panels are a cost-effective choice when you have generous, unshaded roof area to work with.",
      },
      {
        heading: "Do you actually need battery backup?",
        body: "If your area experiences frequent winter outages and you rely on power for essential appliances, a hybrid system with battery backup is worth the additional cost. If outages are rare, a simpler on-grid system with net metering is usually more economical.",
      },
      {
        heading: "Structure quality matters more than people realise",
        body: "Hill weather brings wind loading, snow, and monsoon rain. Hot-dip galvanised mounting structures rated for local wind speeds prevent long-term corrosion and structural issues that cheaper structures can develop within a few years.",
      },
      {
        heading: "Ask about workmanship warranty, not just product warranty",
        body: "Panel and inverter warranties are set by manufacturers, but installation quality — wiring, earthing, roof penetration sealing — is the installer's responsibility. Always confirm what workmanship warranty is included separately.",
      },
    ],
  },
  {
    slug: "common-solar-myths-debunked",
    title: "7 Common Solar Myths in India, Debunked",
    excerpt:
      "From 'solar doesn't work in cold or cloudy weather' to 'maintenance is expensive' — we separate fact from fiction for prospective solar buyers.",
    date: "2025-11-18",
    readTime: "6 min read",
    category: "Solar Myths",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        heading: "Myth 1: Solar doesn't work in cold or hilly climates",
        body: "Panels actually perform more efficiently in cooler temperatures than in extreme heat. What matters more than temperature is correct tilt-angle installation to capture the lower winter sun angle common in hill regions.",
      },
      {
        heading: "Myth 2: Cloudy days mean zero generation",
        body: "Panels continue generating power on cloudy and hazy days, just at reduced output. Annual generation estimates already account for a realistic mix of sunny, partly cloudy, and overcast days through the year.",
      },
      {
        heading: "Myth 3: Solar maintenance is expensive and frequent",
        body: "Solar systems have very few moving parts. Periodic panel cleaning and a bi-annual inspection are usually sufficient, and AMC plans keep annual costs predictable.",
      },
      {
        heading: "Myth 4: Solar panels damage your roof",
        body: "When installed by trained technicians using proper flashing and sealing techniques, mounting structures do not compromise roof integrity, and many designs are fully reversible if a roof ever needs re-laying.",
      },
      {
        heading: "Myth 5: You need to replace your entire electrical system",
        body: "Most homes only require the addition of a solar-ready distribution setup and a net meter; your existing wiring and appliances continue working exactly as before.",
      },
      {
        heading: "Myth 6: Bigger systems are always better",
        body: "Oversizing a system beyond your actual consumption and export limits wastes money. Correct sizing based on your consumption pattern gives the best return on investment.",
      },
      {
        heading: "Myth 7: Government subsidy is too complicated to claim",
        body: "The application process does involve several steps, but a solar installer who regularly files PM Surya Ghar Yojana applications, like our team, can manage the entire process for you.",
      },
    ],
  },
  {
    slug: "net-metering-explained",
    title: "Net Metering Explained: How Your Solar Bill Actually Works",
    excerpt:
      "A plain-language walkthrough of how net metering credits work, what HPSEBL requires, and how to read your net-metered bill.",
    date: "2025-10-25",
    readTime: "5 min read",
    category: "Net Metering",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        heading: "The basic idea",
        body: "During daylight hours, your solar system powers your home first. Any surplus generation is exported to the grid, and the bi-directional meter tracks both the units you export and the units you draw back later.",
      },
      {
        heading: "How your bill is calculated",
        body: "At the end of each billing cycle, the electricity board nets your exported units against your imported units. You're billed only for the net consumption, and in many cases excess export can be carried forward or settled periodically.",
      },
      {
        heading: "Getting your net meter installed",
        body: "After installation, an application is filed with HPSEBL, followed by a technical inspection of your setup. Once approved, your existing meter is replaced with a net meter, and your system is ready to export.",
      },
      {
        heading: "What to watch for on your bill",
        body: "Look for separate line items showing units imported, units exported, and net billable units. If anything looks inconsistent, our team can help interpret your bill and follow up with the DISCOM on your behalf.",
      },
    ],
  },
  {
    slug: "solar-panel-maintenance-tips",
    title: "10 Maintenance Tips to Get the Most Out of Your Solar System",
    excerpt:
      "Practical, low-effort habits that keep your solar system generating at peak efficiency through Himachal's seasons.",
    date: "2025-09-14",
    readTime: "6 min read",
    category: "Maintenance Tips",
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        heading: "1. Clean panels every 2-3 months",
        body: "Dust and pollen build-up gradually reduces output. A soft-water wash restores performance, and cleaning is especially important right after the dusty pre-monsoon months.",
      },
      {
        heading: "2. Check for shading changes",
        body: "Trees and new construction nearby can gradually shade panels that were previously clear. Even partial shading on one panel can affect an entire string's output.",
      },
      {
        heading: "3. Monitor your generation app or meter",
        body: "A sudden, unexplained drop in daily generation is often the earliest sign of a fault, letting you catch issues before they become costly.",
      },
      {
        heading: "4. Inspect after heavy snow or storms",
        body: "Hill weather can be intense. A quick visual check after major snow or windstorms helps catch any structural movement or debris accumulation early.",
      },
      {
        heading: "5. Keep the inverter area ventilated",
        body: "Inverters generate heat and perform best in a clean, ventilated, shaded location, away from direct moisture exposure.",
      },
      {
        heading: "6. Schedule a bi-annual inspection",
        body: "A professional check of wiring, earthing, and mounting hardware twice a year catches wear and tear before it affects performance or safety.",
      },
      {
        heading: "7. Keep documentation handy",
        body: "Store your warranty cards, commissioning report, and net-meter documents together, they're needed for any future service or claim.",
      },
      {
        heading: "8. Don't DIY electrical repairs",
        body: "Always use certified technicians for any wiring or inverter work, both for safety and to avoid voiding your warranty.",
      },
      {
        heading: "9. Track your subsidy and net-metering credits",
        body: "Periodically confirm your export credits are reflected correctly on your electricity bill.",
      },
      {
        heading: "10. Consider an AMC plan",
        body: "A fixed annual maintenance contract bundles cleaning, inspection, and priority support, so upkeep never falls through the cracks.",
      },
    ],
  },
  {
    slug: "true-cost-of-solar-in-2026",
    title: "The True Cost of Going Solar in 2026: A Realistic Breakdown",
    excerpt:
      "Upfront cost, subsidy offset, monthly savings, and payback period — a realistic financial picture for homeowners considering solar this year.",
    date: "2026-01-28",
    readTime: "7 min read",
    category: "Solar Cost",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        heading: "What determines your system cost",
        body: "System cost scales primarily with capacity (kW), panel and inverter brand tier, and site-specific factors like structure type and cable runs. A detailed site survey gives the most accurate quote.",
      },
      {
        heading: "How subsidy changes the equation",
        body: "PM Surya Ghar Yojana subsidy directly reduces your net upfront investment. Because it's credited after installation and net-meter commissioning, most customers plan for the full cost first and receive the subsidy as a bill credit or bank transfer afterward.",
      },
      {
        heading: "Estimating monthly savings",
        body: "Monthly savings depend on your consumption pattern relative to what your system generates. Our Solar Savings Calculator gives an instant estimate based on your current electricity bill, and our team can refine it with your exact usage data.",
      },
      {
        heading: "Typical payback period",
        body: "Most residential systems in Himachal, after accounting for subsidy, pay back their net cost within a few years, after which the electricity generated is essentially free for the remainder of the system's 25-year lifespan.",
      },
      {
        heading: "Financing and payment options",
        body: "We work with customers on flexible payment schedules and can guide you toward solar-specific loan products offered by several banks and NBFCs, where available.",
      },
    ],
  },
];
