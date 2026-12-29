export type ProductSlug =
  | "smart-bms"
  | "lifepo4-chargers"
  | "telemetry-logger"
  | "power-distribution";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductHighlight {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductPageData {
  slug: ProductSlug;
  breadcrumb: string;
  eyebrow: string;
  titleDark: string;
  titleGreen: string;
  description: string;
  ctaPrimary: string;
  specCardTitle: string;
  specs: readonly ProductSpec[];
  specNote: string;
  highlights: readonly ProductHighlight[];
  featuresEyebrow: string;
  featuresTitle: string;
  featuresSubtitle: string;
  features: readonly ProductFeature[];
  ctaHeading: string;
  ctaSubtext: string;
  relatedLinks: readonly { label: string; href: string }[];
}

export const SMART_BMS_DATA: ProductPageData = {
  slug: "smart-bms",
  breadcrumb: "Smart BMS Modules",
  eyebrow: "COOLBAT · Core Electronics",
  titleDark: "Intelligent",
  titleGreen: "Smart BMS Modules",
  description:
    "Precision cell-balancing, multi-layer electrical protection, and real-time Bluetooth/CAN telemetry engineered specifically for COOLBAT LiFePO4 battery systems.",
  ctaPrimary: "Request BMS Datasheet",
  specCardTitle: "Smart BMS Envelope",
  specs: [
    { label: "Series Support", value: "4S – 16S (12.8 V – 51.2 V)" },
    { label: "Continuous Current", value: "50 A – 250 A" },
    { label: "Balancing Method", value: "Active / Passive hybrid balancing" },
    { label: "Connectivity", value: "BLE Mobile App · CAN · RS485" },
    { label: "Protections", value: "OVP, UVP, OCP, SCP & Thermal" },
    { label: "Operating Temp", value: "-20 °C to +75 °C" },
  ],
  specNote:
    "Representative module specs. Protection thresholds are calibrated to each COOLBAT pack.",
  highlights: [
    {
      eyebrow: "Cell Longevity",
      title: "Tighter cell balance across 5,000+ cycles",
      description:
        "Continuous voltage equalization prevents weak-cell drift and preserves full usable pack capacity over a 10+ year service life.",
    },
    {
      eyebrow: "Live Diagnostics",
      title: "Instant visibility on your smartphone",
      description:
        "Inspect individual cell voltages, charge current, temperature sensors, and fault logs directly in the COOLBAT companion app.",
    },
  ],
  featuresEyebrow: "Protection & Telemetry",
  featuresTitle: "Built-in safety at every operating point",
  featuresSubtitle:
    "Designed to safeguard both home backup banks and rugged off-grid packs.",
  features: [
    {
      title: "Multi-sensor thermal cutoff",
      description: "Monitors cell and MOSFET temperatures to prevent overheating under heavy loads.",
    },
    {
      title: "Short-circuit & surge guard",
      description: "Sub-millisecond hardware trip response protects connected inverters and appliances.",
    },
    {
      title: "Accurate SoC estimation",
      description: "Coulomb-counting algorithms tuned for flat LiFePO4 voltage curves.",
    },
    {
      title: "Low standby draw",
      description: "Ultra-low quiescent current preserves charge during seasonal storage.",
    },
    {
      title: "Inverter & solar comms",
      description: "Seamless closed-loop communication with compatible hybrid inverters.",
    },
    {
      title: "Engineered in India",
      description: "Tested against Indian grid fluctuations and ambient thermal conditions.",
    },
  ],
  ctaHeading: "Need a Smart BMS matched to your pack?",
  ctaSubtext:
    "Share your voltage, continuous current, and communication interface requirements.",
  relatedLinks: [
    { label: "All Products", href: "/products" },
    { label: "Intelligent LiFePO4 Chargers", href: "/products/lifepo4-chargers" },
    { label: "Home Inverter Packs", href: "/battery-packs/inverter" },
  ],
};

export const LIFEPO4_CHARGERS_DATA: ProductPageData = {
  slug: "lifepo4-chargers",
  breadcrumb: "Intelligent LiFePO4 Chargers",
  eyebrow: "COOLBAT · Charging Systems",
  titleDark: "Fast & Safe",
  titleGreen: "LiFePO4 Chargers",
  description:
    "Microcontroller-driven CC/CV chargers built to charge COOLBAT packs rapidly without over-voltage stress or thermal degradation.",
  ctaPrimary: "Enquire About Chargers",
  specCardTitle: "Charger Envelope",
  specs: [
    { label: "Output Voltage", value: "14.6 V / 29.2 V / 58.4 V" },
    { label: "Charge Current", value: "10 A – 60 A" },
    { label: "Charging Profile", value: "3-Stage CC / CV / Cutoff" },
    { label: "Efficiency", value: "> 93% peak conversion" },
    { label: "Enclosure", value: "Fan-cooled anodized aluminum" },
    { label: "Safety", value: "Reverse-polarity & spark-free" },
  ],
  specNote:
    "Available in portable carry formats for camping/travel and wall-mount units for home setups.",
  highlights: [
    {
      eyebrow: "Chemistry-Matched",
      title: "No lead-acid desulfation pulses",
      description:
        "Purpose-built LiFePO4 charging curves prevent BMS nuisance trips and maximize battery cycle life.",
    },
    {
      eyebrow: "Zero-Volt Wake-Up",
      title: "Safely recovers protected packs",
      description:
        "Soft-start pre-charge circuitry wakes batteries from deep-discharge BMS sleep mode cleanly.",
    },
  ],
  featuresEyebrow: "Charging Precision",
  featuresTitle: "Faster turnaround between trips and outages",
  featuresSubtitle:
    "Reliable power conversion for garage, basecamp, and expedition charging.",
  features: [
    {
      title: "Wide AC input tolerance",
      description: "Handles 160 V – 270 V AC grid swings reliably.",
    },
    {
      title: "Spark-free connection",
      description: "Output remains isolated until valid battery voltage is detected.",
    },
    {
      title: "Thermal derating",
      description: "Automatically regulates output current in high ambient heat.",
    },
    {
      title: "Clear LED & app status",
      description: "Immediate visual indication of bulk, absorption, and full charge.",
    },
    {
      title: "Rugged connectors",
      description: "High-current Anderson and ring-terminal harness options.",
    },
    {
      title: "Compact & portable",
      description: "Easy to stow alongside camping and adventure-trip gear.",
    },
  ],
  ctaHeading: "Looking for the right charger rating?",
  ctaSubtext:
    "Tell us your COOLBAT pack Ah capacity and desired recharge time.",
  relatedLinks: [
    { label: "All Products", href: "/products" },
    { label: "Smart BMS Modules", href: "/products/smart-bms" },
    { label: "Camping Battery Packs", href: "/battery-packs/camping" },
  ],
};

export const TELEMETRY_LOGGER_DATA: ProductPageData = {
  slug: "telemetry-logger",
  breadcrumb: "Energy & Telemetry Monitor",
  eyebrow: "COOLBAT · Diagnostics & IoT",
  titleDark: "Real-Time",
  titleGreen: "Energy & Telemetry Monitor",
  description:
    "On-board data logging and fleet/site monitoring hardware that records charge cycles, load peaks, and pack health over time.",
  ctaPrimary: "Request Telemetry Demo",
  specCardTitle: "Telemetry Unit Envelope",
  specs: [
    { label: "Supply Range", value: "9 V – 72 V DC wide input" },
    { label: "Interfaces", value: "CAN · RS485 · BLE · Optional 4G" },
    { label: "Local Storage", value: "32 GB onboard cycle ring-buffer" },
    { label: "Metrics Logged", value: "V, I, SoC, SoH, Cell ΔV, Temp" },
    { label: "Alerts", value: "Push notifications & fault flags" },
    { label: "Mounting", value: "DIN-rail or compact chassis mount" },
  ],
  specNote:
    "Ideal for solar installations, commercial backup banks, and multi-day expedition rigs.",
  highlights: [
    {
      eyebrow: "Predictive Care",
      title: "Spot load anomalies before downtime",
      description:
        "Historical discharge trends help size solar arrays, verify warranty compliance, and optimize energy usage.",
    },
    {
      eyebrow: "Offline Resilience",
      title: "Logs continuously without internet",
      description:
        "High-resolution onboard flash stores months of telemetry and syncs automatically when reconnected.",
    },
  ],
  featuresEyebrow: "Actionable Energy Data",
  featuresTitle: "Complete visibility across single packs or banks",
  featuresSubtitle:
    "Turn raw battery metrics into clear runtime and health insights.",
  features: [
    {
      title: "High-resolution sampling",
      description: "Captures short inverter startup surges and transient loads.",
    },
    {
      title: "Mobile & web export",
      description: "Export CSV diagnostics or view live dashboards on your phone.",
    },
    {
      title: "Multi-pack aggregation",
      description: "Monitors parallel battery strings from a single interface.",
    },
    {
      title: "Low power footprint",
      description: "Draws minimal milliwatts so backup autonomy stays intact.",
    },
    {
      title: "Tamper & event logs",
      description: "Timestamped records of over-temperature or overload events.",
    },
    {
      title: "Plug-and-play harness",
      description: "Connects directly to COOLBAT BMS communication ports.",
    },
  ],
  ctaHeading: "Want deeper visibility into your energy system?",
  ctaSubtext:
    "Talk to our team about adding telemetry logging to your solar or backup installation.",
  relatedLinks: [
    { label: "All Products", href: "/products" },
    { label: "Power Distribution Units", href: "/products/power-distribution" },
    { label: "Solar Battery Packs", href: "/battery-packs/solar" },
  ],
};

export const POWER_DISTRIBUTION_DATA: ProductPageData = {
  slug: "power-distribution",
  breadcrumb: "Power Distribution & Control",
  eyebrow: "COOLBAT · System Integration",
  titleDark: "Integrated",
  titleGreen: "Power Distribution & Control",
  description:
    "Compact DC power hubs combining busbar distribution, DC-DC charging, circuit protection, and auxiliary 12 V / USB outputs for off-grid and solar setups.",
  ctaPrimary: "Configure Power Hub",
  specCardTitle: "Power Hub Envelope",
  specs: [
    { label: "System Bus", value: "12 V / 24 V / 48 V DC" },
    { label: "Main Bus Rating", value: "Up to 200 A continuous" },
    { label: "Auxiliary Outputs", value: "Fused DC, Anderson & USB-C PD" },
    { label: "Solar Input", value: "Integrated MPPT option (up to 40 A)" },
    { label: "Protection", value: "Resettable breakers & pre-charge" },
    { label: "Enclosure", value: "Powder-coated aluminum · IP54" },
  ],
  specNote:
    "Simplifies wiring for camper builds, overland vehicles, and compact off-grid cabins.",
  highlights: [
    {
      eyebrow: "Clean Wiring",
      title: "Replaces tangled fuse boxes and loose relays",
      description:
        "Centralizes battery, solar, alternator, and appliance connections into one serviceable unit.",
    },
    {
      eyebrow: "Safe Switching",
      title: "Built-in inverter pre-charge & master isolate",
      description:
        "Prevents inrush arcing when connecting high-capacitance inverters.",
    },
  ],
  featuresEyebrow: "System Balance-of-Plant",
  featuresTitle: "Everything between your battery and your loads",
  featuresSubtitle:
    "Engineered for faster installation and safer field maintenance.",
  features: [
    {
      title: "Alternator + Solar ready",
      description: "Supports dual-source charging on adventure and overland trips.",
    },
    {
      title: "Individually fused circuits",
      description: "Quick fault isolation with blown-fuse LED indicators.",
    },
    {
      title: "Heavy-duty copper busbars",
      description: "Low voltage drop under high continuous current draw.",
    },
    {
      title: "Keyed connectors",
      description: "Prevents accidental polarity reversal during setup.",
    },
    {
      title: "Compact wall/panel mount",
      description: "Fits cleanly inside vehicle canopies or utility closets.",
    },
    {
      title: "COOLBAT ecosystem match",
      description: "Pre-paired with COOLBAT battery packs and telemetry.",
    },
  ],
  ctaHeading: "Building a complete off-grid or overland power setup?",
  ctaSubtext:
    "Share your load list and charging sources to configure a matched power hub.",
  relatedLinks: [
    { label: "All Products", href: "/products" },
    { label: "Energy & Telemetry Monitor", href: "/products/telemetry-logger" },
    { label: "Adventure-Trip Packs", href: "/battery-packs/adventure-trip" },
  ],
};

export const PRODUCT_PAGES: Record<ProductSlug, ProductPageData> = {
  "smart-bms": SMART_BMS_DATA,
  "lifepo4-chargers": LIFEPO4_CHARGERS_DATA,
  "telemetry-logger": TELEMETRY_LOGGER_DATA,
  "power-distribution": POWER_DISTRIBUTION_DATA,
};

export const PRODUCT_NAV_LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Smart BMS Modules", href: "/products/smart-bms" },
  { label: "Intelligent LiFePO4 Chargers", href: "/products/lifepo4-chargers" },
  { label: "Energy & Telemetry Monitor", href: "/products/telemetry-logger" },
  { label: "Power Distribution & Control", href: "/products/power-distribution" },
] as const;