window.EcoAwareData = window.EcoAwareData || {};

window.EcoAwareData.categories = [
  {
    id: "plastic",
    name: "Plastic Waste",
    summary: "Single-use plastics linger for centuries and clog drains if they stay mixed with household trash.",
    overview:
      "Single-use plastics linger for centuries and clog drains if they stay mixed with household trash. Lightweight wrappers, multilayer packets, and disposable cutlery are designed for convenience, not recovery, so they travel from bins to landfills and eventually into rivers and oceans.",
    problems: [
      "Contaminated plastics reduce recycling quality and are rejected by material recovery facilities.",
      "Burning plastic releases dioxins and other toxic fumes that harm nearby communities.",
      "Plastic fragments break down into microplastics that enter food chains and drinking water."
    ],
    solutions: [
      "Refuse unnecessary single-use items and switch to durable alternatives.",
      "Set up a dry waste corner at home or work and keep plastics clean and dry for collection.",
      "Support extended producer responsibility (EPR) drives and certified take-back centres."
    ],
    quickActions: [
      "Use cloth bags instead of disposable carry bags",
      "Reuse sturdy containers and bottles before recycling",
      "Join a community cleanup or plastic audit"
    ],
    tip: "Segregate dry plastic at source so recyclers can recover it safely.",
    color: "#2E8B57",
    references: [
      {
        label: "MOEF Plastic Waste Rules 2016",
        url: "https://moef.gov.in/division/pcd/"
      },
      {
        label: "CPCB Plastic Waste Management",
        url: "https://cpcb.nic.in/plastic-waste/"
      }
    ],
    gallery: [
      {
        type: "do",
        caption: "Rinse and dry PET bottles before handing them to a recycler.",
        image: "https://images.unsplash.com/photo-1581579186988-cd1f4f5fd1b9?auto=format&fit=crop&w=400&q=80",
        alt: "Volunteers sorting clean plastic bottles into sacks."
      },
      {
        type: "dont",
        caption: "Avoid littering plastic near drains; bag and store it securely.",
        image: "https://images.unsplash.com/photo-1508182311256-e3f7d6dccd48?auto=format&fit=crop&w=400&q=80",
        alt: "Plastic waste scattered across a roadside drain."
      },
      {
        type: "do",
        caption: "Opt for refill stations for household cleaners and staples.",
        image: "https://images.unsplash.com/photo-1585386959984-a4155226d8f8?auto=format&fit=crop&w=400&q=80",
        alt: "Person refilling a reusable glass container at a bulk store."
      }
    ]
  },
  {
    id: "food",
    name: "Food Waste",
    summary: "Food scraps decompose quickly and release methane when they end up in mixed garbage.",
    overview:
      "Food scraps decompose quickly and release methane when they end up in mixed garbage. In landfills the nutrients are locked away, while leachate from decaying food contaminates soil and groundwater.",
    problems: [
      "Overflowing bins attract pests and create foul odours in neighbourhoods.",
      "Unmanaged food waste emits methane, a greenhouse gas more potent than carbon dioxide.",
      "Valuable nutrients are lost instead of returning to soil through composting."
    ],
    solutions: [
      "Plan meals, store perishables correctly, and donate surplus food wherever possible.",
      "Segregate kitchen waste daily and compost it using home bins or community pits.",
      "Partner with local farmers or gardens to share compost or anaerobic digester feedstock."
    ],
    quickActions: [
      "Set up a countertop compost caddy at home",
      "Track leftovers in a weekly meal planner",
      "Share extra cooked food through local volunteer groups"
    ],
    tip: "Keep a sealed container near the sink so it is easy to separate peels and scraps.",
    color: "#20A4A0",
    references: [
      {
        label: "Swachh Bharat: Wet Waste Management",
        url: "https://swachhbharatmission.gov.in/"
      },
      {
        label: "FAO Food Loss and Waste",
        url: "https://www.fao.org/platform-food-loss-waste/en/"
      }
    ],
    gallery: [
      {
        type: "do",
        caption: "Aerate compost piles weekly to avoid odour and speed up decomposition.",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=400&q=80",
        alt: "Hands turning compost inside a wooden bin."
      },
      {
        type: "dont",
        caption: "Do not mix plastic packaging with wet waste; remove labels first.",
        image: "https://images.unsplash.com/photo-1528323273322-d81458248d40?auto=format&fit=crop&w=400&q=80",
        alt: "Food scraps mixed with plastic cutlery in a bin."
      },
      {
        type: "do",
        caption: "Store fruits and vegetables properly to extend shelf life.",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80",
        alt: "Glass containers filled with prepped vegetables inside a refrigerator."
      }
    ]
  },
  {
    id: "ewaste",
    name: "E-Waste",
    summary: "Discarded electronics contain toxic metals that leach into soil when dumped informally.",
    overview:
      "Discarded electronics contain toxic metals that leach into soil when dumped informally. Informal dismantling burns plastic casings and releases lead, mercury, and brominated flame retardants into the air.",
    problems: [
      "Informal dismantling exposes workers to hazardous fumes and sharp components.",
      "Heavy metals contaminate soil and water, entering crops and livestock.",
      "Data-bearing devices tossed out carelessly risk privacy breaches."
    ],
    solutions: [
      "Back up data, wipe devices securely, and deposit them at authorised collection centres.",
      "Extend gadget life through repairs, upgrades, and modular components.",
      "Choose brands that offer take-back programs and design for recyclability."
    ],
    quickActions: [
      "Back up and wipe devices before disposal",
      "Drop obsolete gadgets at authorised e-waste points",
      "Support repair cafes or skill workshops"
    ],
    tip: "Bundle small accessories like chargers and cables so they do not get lost in transit.",
    color: "#1F78D1",
    references: [
      {
        label: "CPCB E-Waste Guidelines",
        url: "https://cpcb.nic.in/e-waste/"
      },
      {
        label: "MOEF E-Waste Rules 2022",
        url: "https://moef.gov.in/"
      }
    ],
    gallery: [
      {
        type: "do",
        caption: "Label and store old phones until the next collection drive.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
        alt: "Old phones neatly stacked and labelled for recycling."
      },
      {
        type: "dont",
        caption: "Never burn cables; toxins released are dangerous for lungs and soil.",
        image: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=400&q=80",
        alt: "Cable insulation being burned in an open field."
      },
      {
        type: "do",
        caption: "Use certified repair centres to extend device life.",
        image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=400&q=80",
        alt: "Technician repairing a smartphone on a workbench."
      }
    ]
  },
  {
    id: "industrial",
    name: "Industrial Waste",
    summary: "Industrial waste covers sludges, chemicals, and high-volume scraps that need strict handling.",
    overview:
      "Industrial waste covers sludges, chemicals, and high-volume scraps that need strict handling. Poor disposal contaminates ecosystems, impacts workers, and damages a company’s compliance record.",
    problems: [
      "Untreated effluents pollute nearby water bodies and agricultural land.",
      "Improper storage of hazardous waste increases workplace accidents.",
      "Missing documentation leads to penalties and loss of community trust."
    ],
    solutions: [
      "Map waste streams, classify hazardous components, and document movement transparently.",
      "Invest in cleaner production technologies and closed-loop water or material systems.",
      "Train staff in personal protective equipment (PPE) and emergency response."
    ],
    quickActions: [
      "Audit waste streams every quarter",
      "Label drums and storage clearly",
      "Share compliance reports with the community"
    ],
    tip: "Partner with authorised recyclers who can co-process industrial by-products safely.",
    color: "#8A5A44",
    references: [
      {
        label: "MOEF Hazardous Waste Rules",
        url: "https://moef.gov.in/"
      },
      {
        label: "CPCB Guidelines for Co-processing",
        url: "https://cpcb.nic.in/"
      }
    ],
    gallery: [
      {
        type: "do",
        caption: "Store drums on bunded floors to prevent leaks.",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=400&q=80",
        alt: "Industrial barrels stored on a contained platform."
      },
      {
        type: "dont",
        caption: "Do not dump sludge in open land; it contaminates groundwater.",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80",
        alt: "Polluted industrial runoff entering a natural water channel."
      },
      {
        type: "do",
        caption: "Equip staff with PPE and emergency showers near handling zones.",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80",
        alt: "Worker wearing protective gear inside a manufacturing unit."
      }
    ]
  }
];

window.EcoAwareData.quiz = [
  {
    id: 1,
    question: "Which item typically takes the longest to break down in the environment when littered?",
    options: ["Plastic grocery bag", "Banana peel", "Newspaper", "Cotton cloth"],
    correctIndex: 0,
    explanation:
      "Lightweight plastic bags can persist for hundreds of years, fragmenting into microplastics that continue to pollute soil and water."
  },
  {
    id: 2,
    question: "What is the most effective first step before sending plastic packaging for recycling?",
    options: [
      "Rinse and dry the packaging",
      "Mix it with kitchen scraps",
      "Flatten it with heavy objects",
      "Burn labels off with a lighter"
    ],
    correctIndex: 0,
    explanation:
      "Keeping plastics clean and dry prevents contamination at the material recovery facility and increases the chance that it will be recycled."
  },
  {
    id: 3,
    question: "How can households cut methane emissions from food waste?",
    options: [
      "Send peels to the landfill",
      "Compost scraps or use bio-digesters",
      "Spray leftovers with perfume",
      "Seal wet waste inside plastic bags"
    ],
    correctIndex: 1,
    explanation:
      "Composting or bio-digesting food scraps converts organic waste into useful soil amendments without producing methane-heavy landfill gases."
  },
  {
    id: 4,
    question: "Which of the following is a safe practice for handling old mobile phones?",
    options: [
      "Burning cables to recover copper quickly",
      "Discarding phones with mixed household waste",
      "Wiping data and dropping them at an authorised centre",
      "Storing them in humid areas until they corrode"
    ],
    correctIndex: 2,
    explanation: "Authorised e-waste centres treat devices safely and ensure data privacy after devices are wiped."
  },
  {
    id: 5,
    question: "Why must industrial waste drums be clearly labelled and stored on bunded floors?",
    options: [
      "Labels help workers identify risks and bunds contain leaks",
      "It makes the warehouse look organised for visitors",
      "Painted drums are easier to sell second-hand",
      "Bunds make it easier to stack drums higher"
    ],
    correctIndex: 0,
    explanation:
      "Clear labelling communicates hazards and bunded floors prevent spills from spreading into soil or drains."
  },
  {
    id: 6,
    question: "A neighbour reports piles of mixed waste near a stormwater drain. What should your response emphasise?",
    options: [
      "Advise them to burn it at night",
      "Collect details, log it, and flag the category for follow-up",
      "Tell them it is not your responsibility",
      "Suggest they push it into the drain before the rain"
    ],
    correctIndex: 1,
    explanation:
      "Documentation helps track problem spots, and categorising the issue enables targeted clean-up and awareness drives."
  },
  {
    id: 7,
    question: "What habit keeps food waste from attracting pests at home?",
    options: [
      "Leaving bins open for ventilation",
      "Emptying wet waste daily into a sealed container",
      "Sprinkling sugar over leftover food",
      "Rinsing bins only once a month"
    ],
    correctIndex: 1,
    explanation:
      "A sealed container emptied into a compost system each day eliminates smells and pest access."
  },
  {
    id: 8,
    question: "Why does EcoAware display a message that data is stored locally?",
    options: [
      "To warn users that their browser may share data publicly",
      "To reassure users that quiz attempts and reports stay on their device",
      "Because the site cannot function without internet access",
      "To encourage users to delete their cache before leaving"
    ],
    correctIndex: 1,
    explanation:
      "EcoAware relies on localStorage for demo purposes, so the message clarifies that information never leaves the user's device."
  }
];


