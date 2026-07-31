export type Faq = {
  question: string;
  answer: string;
  category: "Solar" | "Subsidy" | "Installation" | "Warranty" | "Maintenance" | "Net Metering";
};

export const faqs: Faq[] = [
  {
    category: "Solar",
    question: "How does a rooftop solar system work?",
    answer:
      "Solar panels convert sunlight into DC electricity, which an inverter converts into usable AC power for your home. Any surplus power can be exported to the grid through net metering, and used appliances draw first from solar before the grid.",
  },
  {
    category: "Solar",
    question: "How much roof space do I need for a solar system?",
    answer:
      "As a general guide, 1 kW of solar capacity needs roughly 80-100 sq. ft. of shadow-free roof area. A typical 3 kW home system needs about 250-300 sq. ft., though exact requirements depend on panel type and roof orientation.",
  },
  {
    category: "Solar",
    question: "Will solar panels work well in Himachal's hilly, cloudy weather?",
    answer:
      "Yes. Modern panels still generate power on cloudy and hazy days, just at a lower output. Himachal's cooler temperatures actually help panel efficiency, and correct tilt-angle installation compensates for lower winter sun angles.",
  },
  {
    category: "Solar",
    question: "What size solar system do I need for my home?",
    answer:
      "System size depends on your average monthly electricity bill and sanctioned load. Use our Solar Savings Calculator on this website for an instant recommendation, or share your last three electricity bills with our team for an exact sizing.",
  },
  {
    category: "Solar",
    question: "What is the difference between on-grid, off-grid, and hybrid systems?",
    answer:
      "On-grid systems connect to the electricity grid and support net metering but have no backup during outages. Off-grid systems run entirely on batteries with no grid connection. Hybrid systems combine both — grid-connected with battery backup for outages.",
  },
  {
    category: "Solar",
    question: "How many years does a solar panel last?",
    answer:
      "Quality solar panels are designed to perform for 25 years or more, with manufacturers guaranteeing at least 80% output even after 25 years. Inverters and batteries typically need replacement or servicing sooner, around 8-15 years.",
  },
  {
    category: "Subsidy",
    question: "What is the PM Surya Ghar Muft Bijli Yojana?",
    answer:
      "It is a central government scheme offering direct capital subsidy to households that install rooftop solar, with the goal of providing up to 300 free units of electricity per month to eligible families. Subsidy is credited directly to the applicant's bank account.",
  },
  {
    category: "Subsidy",
    question: "How much subsidy can I get under PM Surya Ghar Yojana?",
    answer:
      "Subsidy amounts are tiered by system size, for example higher support for smaller systems up to 3 kW and a capped amount for larger systems. Exact slabs are set by the government and may be revised — our team confirms the current applicable amount at the time of application.",
  },
  {
    category: "Subsidy",
    question: "Who is eligible for the rooftop solar subsidy?",
    answer:
      "Any residential electricity consumer with a valid connection, a suitable rooftop, and no existing solar subsidy availed on the same connection can generally apply. Our team verifies your specific eligibility during the site visit.",
  },
  {
    category: "Subsidy",
    question: "What documents are required to apply for the subsidy?",
    answer:
      "Typically an electricity bill/consumer number, proof of roof ownership or residence, a bank passbook copy for subsidy transfer, and Aadhaar-linked identification. We help collect and file all documents on your behalf.",
  },
  {
    category: "Subsidy",
    question: "How long does the subsidy approval process take?",
    answer:
      "Timelines vary by DISCOM workload, but the process from application to subsidy disbursal generally takes a few weeks to a couple of months after installation and net-meter commissioning. We track your application status throughout.",
  },
  {
    category: "Subsidy",
    question: "Does subsidy availability change over time?",
    answer:
      "Yes, subsidy slabs, eligibility rules, and scheme guidelines are set by the Government of India and can be revised. We always apply the most current guidelines at the time of your application — please treat figures on this website as indicative.",
  },
  {
    category: "Installation",
    question: "How long does a residential solar installation take?",
    answer:
      "A typical home rooftop installation takes 1-3 days for physical mounting and wiring, once the system design is finalised. Net-meter approval and commissioning by the electricity board may add a few additional weeks.",
  },
  {
    category: "Installation",
    question: "Do I need to be home during installation?",
    answer:
      "It helps to have someone available for roof access and final walkthrough, but our certified technicians manage the entire installation process independently and brief you at handover.",
  },
  {
    category: "Installation",
    question: "Can solar panels be installed on any type of roof?",
    answer:
      "Solar can be installed on RCC flat roofs, sloped tin/tile roofs, and ground-mount structures. Our engineers assess your specific roof type, shading, and orientation before recommending the best mounting approach.",
  },
  {
    category: "Installation",
    question: "What happens to my system during power cuts?",
    answer:
      "Standard on-grid systems automatically shut off during a grid outage for safety, as required by electrical codes. If you need power during outages, a hybrid system with battery backup is recommended.",
  },
  {
    category: "Warranty",
    question: "What warranty do Nachwal Solar Agency installations carry?",
    answer:
      "Solar panels typically carry a 10-12 year product warranty with a 25-year performance warranty, inverters carry 5-10 year warranties, and our own workmanship is covered separately. Exact terms depend on the brand selected for your project.",
  },
  {
    category: "Warranty",
    question: "Is installation workmanship covered separately from product warranty?",
    answer:
      "Yes. Product warranty covers manufacturing defects and is handled directly with the brand, while our workmanship warranty covers our installation quality, wiring, and mounting for the period specified in your project agreement.",
  },
  {
    category: "Maintenance",
    question: "How often should solar panels be cleaned?",
    answer:
      "In Himachal's dusty summer and post-monsoon conditions, cleaning every 2-3 months is generally sufficient for optimal output. Homes near dusty roads or under trees may need more frequent cleaning.",
  },
  {
    category: "Maintenance",
    question: "What maintenance does a solar system need?",
    answer:
      "Beyond periodic cleaning, systems benefit from a bi-annual inspection of wiring, earthing, inverter health, and mounting structure integrity, especially before and after the monsoon season. Our AMC plans cover this on a fixed schedule.",
  },
  {
    category: "Net Metering",
    question: "What is net metering and why does it matter?",
    answer:
      "Net metering allows surplus solar power you generate but don't use to be exported to the grid, earning bill credits. At night or on low-sun days, you draw back from the grid, and the meter nets the two against each other.",
  },
  {
    category: "Net Metering",
    question: "How do I get a net meter installed with HPSEBL?",
    answer:
      "After your solar installation, an application is filed with the local electricity board (HPSEBL) for a bi-directional net meter, followed by a site inspection and meter replacement. We manage this entire coordination for our customers.",
  },
];
