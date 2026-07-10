export const navigation = [
  { label: "Home", target: "home" },
  { label: "About Us", target: "about" },
  { label: "Products", target: "products", dropdown: true },
  { label: "Services", target: "services" },
  { label: "Certifications", target: "certifications" },
  { label: "Contact", target: "contact" },
];

export const valuePropositions = [
  {
    icon: "shield",
    title: "Documented Quality",
    description:
      "Clear specifications, dependable batch controls, and product documentation support every supply decision.",
  },
  {
    icon: "lightbulb",
    title: "Application-Led Innovation",
    description:
      "We translate performance targets into practical ingredient and formulation options.",
  },
  {
    icon: "leaf",
    title: "Responsible Choices",
    description:
      "Safer handling, thoughtful sourcing, and lower-impact alternatives are considered from the start.",
  },
  {
    icon: "handshake",
    title: "Partnership That Responds",
    description:
      "Commercial and technical teams stay close—from first sample through repeat supply.",
  },
];

export const products = [
  {
    id: "solvents",
    name: "Solvents",
    category: "Chemical",
    shortDescription:
      "Application-matched solvents for reliable solvency, evaporation, and process performance.",
    description:
      "High-purity, application-matched solvents selected for solvency, evaporation profile, process compatibility, and consistent manufacturing performance.",
    applications: ["Coatings and inks", "Adhesives", "Extraction", "Process cleaning"],
  },
  {
    id: "surfactants",
    name: "Surfactants",
    category: "Chemical",
    shortDescription:
      "Flexible systems for detergency, wetting, emulsification, and controlled foam.",
    description:
      "Anionic, nonionic, and amphoteric systems for detergency, wetting, emulsification, and controlled foam across industrial formulations.",
    applications: ["Detergents", "Institutional cleaning", "Textile processing", "Emulsions"],
  },
  {
    id: "preservatives",
    name: "Preservatives",
    category: "Chemical",
    shortDescription:
      "Broad-spectrum protection selected for pH, compatibility, and intended application.",
    description:
      "Broad-spectrum protection systems that help maintain product integrity against microbial risk, selected for pH, compatibility, and intended use.",
    applications: ["Water-based systems", "Industrial cleaners", "Coatings", "Process fluids"],
  },
  {
    id: "specialty-additives",
    name: "Specialty Additives",
    category: "Chemical",
    shortDescription:
      "Targeted modifiers for rheology, dispersion, defoaming, chelation, and stability.",
    description:
      "Functional modifiers for rheology, dispersion, defoaming, chelation, corrosion control, and stability—matched to specific formulation challenges.",
    applications: ["Coatings", "Construction chemicals", "Lubricants", "Adhesives"],
  },
  {
    id: "industrial-cleaning",
    name: "Industrial Cleaning Ingredients",
    category: "Chemical",
    shortDescription:
      "Performance-focused builders, chelants, wetting agents, and low-foam systems.",
    description:
      "Builders, chelants, alkalinity sources, wetting agents, and low-foam systems for effective cleaning in demanding industrial environments.",
    applications: ["CIP systems", "Food-plant sanitation", "Degreasers", "Facility maintenance"],
  },
  {
    id: "emollients",
    name: "Emollients",
    category: "Cosmetic",
    shortDescription:
      "Sensorial ingredients that improve slip, softness, spreadability, and after-feel.",
    description:
      "From silky-light esters to rich plant-derived oils, our emollients improve slip, softness, spreadability, and after-feel without compromising stability.",
    applications: ["Facial care", "Body care", "Sun care", "Color cosmetics"],
  },
  {
    id: "fragrance-ingredients",
    name: "Fragrance Ingredients",
    category: "Cosmetic",
    shortDescription:
      "Aroma ingredients, carriers, solubilizers, and fixatives for consistent scent delivery.",
    description:
      "Selected aroma ingredients, carriers, solubilizers, and fixatives designed for consistent scent delivery and formulation compatibility.",
    applications: ["Fine fragrance", "Toiletries", "Body care", "Haircare"],
  },
  {
    id: "active-ingredients",
    name: "Active Ingredients",
    category: "Cosmetic",
    shortDescription:
      "Evidence-led actives for hydration, barrier support, soothing, and visible care.",
    description:
      "Evidence-led actives for hydration, brightening, barrier support, soothing, sebum balance, and visible age care, with practical application guidance.",
    applications: ["Serums", "Moisturizers", "Masks", "Targeted treatments"],
  },
  {
    id: "skincare-base-materials",
    name: "Skincare Base Materials",
    category: "Cosmetic",
    shortDescription:
      "Robust emulsifiers, humectants, rheology modifiers, waxes, and stabilizers.",
    description:
      "Emulsifiers, humectants, rheology modifiers, waxes, and stabilizers for elegant, robust bases across modern skincare formats.",
    applications: ["Creams and lotions", "Gels", "Balms", "Cleansers"],
  },
  {
    id: "haircare-ingredients",
    name: "Haircare Ingredients",
    category: "Cosmetic",
    shortDescription:
      "Conditioning and functional ingredients for smoothness, shine, and protection.",
    description:
      "Conditioning agents, functional polymers, proteins, moisturizers, and scalp-care ingredients for smoothness, manageability, shine, and protection.",
    applications: ["Shampoo", "Conditioner", "Leave-ins", "Scalp treatments"],
  },
];

export const services = [
  {
    number: "01",
    icon: "search",
    title: "Product Sourcing",
    description:
      "We qualify producers, compare specifications, and build supply options around your quality, cost, and lead-time targets.",
    detail: "Supplier qualification • Sample coordination • Alternative matching",
  },
  {
    number: "02",
    icon: "flask",
    title: "Custom Formulation",
    description:
      "Turn a concept or performance brief into a practical formulation direction, with scale-up in mind from day one.",
    detail: "Concept development • Performance optimization • Troubleshooting",
  },
  {
    number: "03",
    icon: "headset",
    title: "Technical Support",
    description:
      "Get clear guidance on compatibility, processing, dosage ranges, documentation, and practical substitutions.",
    detail: "Material selection • Document support • Application guidance",
  },
  {
    number: "04",
    icon: "truck",
    title: "Logistics & Distribution",
    description:
      "Keep production moving with coordinated documentation, compliant handling, and dependable delivery scheduling.",
    detail: "Inventory planning • Order coordination • Delivery visibility",
  },
];

export const certifications = [
  {
    name: "ISO 9001:2015",
    subtitle: "Quality Management",
    summary: "Consistent processes, traceability, and continual improvement.",
    detail:
      "Our quality management framework covers supplier qualification, incoming controls, batch traceability, corrective action, and continual improvement. Certificate scope and current status documentation are available on request.",
  },
  {
    name: "ISO 14001:2015",
    subtitle: "Environmental Management",
    summary: "Structured controls for resources, waste, and environmental obligations.",
    detail:
      "Our environmental management approach supports responsible resource use, controlled waste handling, regulatory awareness, and ongoing reduction of operational impact across sourcing and distribution activities.",
  },
  {
    name: "ISO 45001:2018",
    subtitle: "Health & Safety",
    summary: "Systematic risk prevention for safer people and operations.",
    detail:
      "Our occupational health and safety framework emphasizes hazard identification, risk assessment, training, incident prevention, and continuous improvement across material handling and workplace activities.",
  },
  {
    name: "Halal Indonesia",
    subtitle: "Halal Assurance",
    summary: "Product-specific halal documentation for eligible materials.",
    detail:
      "Selected materials are sourced and handled in line with applicable halal assurance requirements. Supporting declarations and certificates are available according to product, grade, and manufacturing source.",
  },
  {
    name: "BPOM",
    subtitle: "Regulatory Support",
    summary: "Ingredient documentation to support applicable BPOM submissions.",
    detail:
      "We provide product-specific documentation relevant to BPOM submissions where available, including ingredient identity, specifications, COA, SDS, and supporting statements. Eligibility and registration requirements remain formulation- and product-specific.",
  },
];

export const companyStats = [
  { value: "10+", label: "Years of Experience", detail: "Supporting Indonesian industry" },
  { value: "500+", label: "Customer Relationships", detail: "Built through responsive service" },
  { value: "1,000+", label: "Product Options", detail: "Across industrial and personal care" },
];
