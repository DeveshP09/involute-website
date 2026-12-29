import type { BatteryPackPageData } from "@/components/BatteryPackTemplate";

export type BatteryPackSlug =
  | "inverter"
  | "solar"
  | "camping"
  | "adventure-trip";

const DEFAULT_STEPS = [
  {
    number: "01",
    title: "Load & Runtime Check",
    description:
      "Share your appliance wattage, backup hours, inverter rating, or travel setup.",
  },
  {
    number: "02",
    title: "Pack Architecture",
    description:
      "Select the matching COOLBAT LiFePO4 voltage, capacity, BMS telemetry, and enclosure.",
  },
  {
    number: "03",
    title: "Validation & QC",
    description:
      "Cell matching, protection checks, and end-of-line testing prior to dispatch.",
  },
  {
    number: "04",
    title: "Deployment & Support",
    description:
      "Clean installation guidance, mobile app monitoring, and 5-year warranty backing.",
  },
];

export const INVERTER_BATTERY_DATA: BatteryPackPageData = {
  slug: "inverter",
  breadcrumb: "Home Inverter",
  eyebrow: "COOLBAT · Application Series",
  titleWhite: "Battery Packs for",
  titleGreen: "Home Inverters",
  description:
    "Quiet, long-cycle LiFePO4 backup packs engineered to replace lead-acid banks with faster recharge recovery, zero acid fumes, and maintenance-free operation.",
  ctaPrimary: "Get Inverter Pack Quote",
  envelopeTitle: "Home Inverter Envelope",
  specs: [
    { label: "Nominal Voltage", value: "12.8 V / 25.6 V / 48 V" },
    { label: "Capacity", value: "100 Ah – 300 Ah" },
    { label: "Chemistry", value: "LiFePO4 (LFP)" },
    { label: "Cycle Life", value: "5,000+ cycles" },
    { label: "Active Life", value: "10+ years design life" },
    { label: "Monitoring", value: "Smart BMS + Mobile App" },
    { label: "Warranty", value: "5-Year coverage · Made in India" },
  ],
  envelopeNote:
    "Representative envelope. Final pack selection depends on your inverter voltage and backup target.",
  highlights: [
    {
      eyebrow: "Daily Reliability",
      title: "Consistent voltage under household loads",
      description:
        "Maintains stable output for fans, routers, lighting, and work-from-home setups without late-stage lead-acid sag.",
    },
    {
      eyebrow: "Zero Upkeep",
      title: "No distilled water or corrosion checks",
      description:
        "Sealed LiFePO4 architecture eliminates electrolyte topping up and indoor venting concerns.",
    },
  ],
  featuresEyebrow: "Built For Home Backup",
  featuresTitle: "Designed to outlast conventional inverter banks",
  featuresSubtitle:
    "Higher usable capacity, quicker recharge windows, and smartphone visibility.",
  features: [
    {
      title: "5,000+ cycle endurance",
      description: "Engineered for frequent outages and daily cycling across years.",
    },
    {
      title: "Smart app control",
      description: "Track state of charge, voltage, and pack health from your phone.",
    },
    {
      title: "Lighter footprint",
      description: "Easier to move and install than multi-unit tubular lead-acid banks.",
    },
    {
      title: "Integrated BMS protection",
      description: "Guards against over-charge, deep discharge, short circuits, and heat.",
    },
    {
      title: "Faster recharge acceptance",
      description: "Recovers usable capacity efficiently between grid or generator windows.",
    },
    {
      title: "Made in India",
      description: "Built for local grid conditions with accessible service support.",
    },
  ],
  steps: DEFAULT_STEPS,
  ctaHeading: "Upgrading your home inverter setup?",
  ctaSubtext:
    "Share your current battery count and inverter rating to match the right COOLBAT pack.",
  relatedLinks: [
    { label: "Battery Packs Overview", href: "/battery-packs" },
    { label: "Solar Battery Packs", href: "/battery-packs/solar" },
    { label: "Camping Battery Packs", href: "/battery-packs/camping" },
    { label: "Contact Involute", href: "/#contact" },
  ],
};

export const SOLAR_BATTERY_DATA: BatteryPackPageData = {
  slug: "solar",
  breadcrumb: "Solar",
  eyebrow: "COOLBAT · Application Series",
  titleWhite: "Battery Packs for",
  titleGreen: "Solar Storage",
  description:
    "High-efficiency LiFePO4 storage tuned for daily PV charging, clean evening discharge, and multi-year residential or commercial energy independence.",
  ctaPrimary: "Discuss Solar Storage",
  envelopeTitle: "Solar Envelope",
  specs: [
    { label: "Nominal Voltage", value: "24 V / 48 V / 51.2 V" },
    { label: "Capacity", value: "100 Ah – 400 Ah" },
    { label: "Chemistry", value: "LiFePO4 (LFP)" },
    { label: "Cycle Life", value: "5,000+ cycles" },
    { label: "Operating Temp", value: "-10 °C to +55 °C" },
    { label: "Monitoring", value: "Smart BMS + App telemetry" },
    { label: "Warranty", value: "5-Year coverage · Made in India" },
  ],
  envelopeNote:
    "Representative envelope. Configuration aligns with your solar charge controller or hybrid inverter.",
  highlights: [
    {
      eyebrow: "Solar Yield",
      title: "Capture more daytime generation",
      description:
        "High charge/discharge efficiency reduces conversion losses across daily PV cycles.",
    },
    {
      eyebrow: "Partial-SOC Friendly",
      title: "No sulfation penalty on cloudy weeks",
      description:
        "Handles irregular solar charging intervals far better than lead-acid chemistry.",
    },
  ],
  featuresEyebrow: "Built For Renewables",
  featuresTitle: "Storage that keeps pace with your array",
  featuresSubtitle:
    "Predictable cycling, compact scaling, and long service life.",
  features: [
    {
      title: "Deep usable capacity",
      description: "Delivers dependable evening and overnight autonomy.",
    },
    {
      title: "Scalable banks",
      description: "Supports residential rooftops and small commercial loads.",
    },
    {
      title: "Thermal & cell balance",
      description: "Active/passive BMS supervision keeps pack strings aligned.",
    },
    {
      title: "App visibility",
      description: "Inspect charge trends and battery status on demand.",
    },
    {
      title: "Maintenance-free operation",
      description: "Sealed enclosures with zero routine servicing.",
    },
    {
      title: "5-year warranty",
      description: "Backed by Involute's Indian support team.",
    },
  ],
  steps: DEFAULT_STEPS,
  ctaHeading: "Planning a solar storage bank?",
  ctaSubtext:
    "Tell us your kW array size and overnight load to size a COOLBAT solar pack.",
  relatedLinks: [
    { label: "Battery Packs Overview", href: "/battery-packs" },
    { label: "Home Inverter Packs", href: "/battery-packs/inverter" },
    { label: "Adventure-Trip Packs", href: "/battery-packs/adventure-trip" },
    { label: "Contact Involute", href: "/#contact" },
  ],
};

export const CAMPING_BATTERY_DATA: BatteryPackPageData = {
  slug: "camping",
  breadcrumb: "Camping",
  eyebrow: "COOLBAT · Application Series",
  titleWhite: "Battery Packs for",
  titleGreen: "Camping",
  description:
    "Portable, lightweight LiFePO4 power for camp lighting, 12 V coolers, camera gear, and weekend getaways without noisy fuel generators.",
  ctaPrimary: "Explore Camping Packs",
  envelopeTitle: "Camping Envelope",
  specs: [
    { label: "Nominal Voltage", value: "12.8 V" },
    { label: "Capacity", value: "40 Ah – 150 Ah" },
    { label: "Chemistry", value: "LiFePO4 (LFP)" },
    { label: "Form Factor", value: "Lightweight portable" },
    { label: "Operating Temp", value: "-10 °C to +50 °C" },
    { label: "Monitoring", value: "Smart BMS + Mobile App" },
    { label: "Warranty", value: "5-Year coverage · Made in India" },
  ],
  envelopeNote:
    "Representative envelope. Output accessories and cabling vary by camp setup.",
  highlights: [
    {
      eyebrow: "Portability",
      title: "Easy to lift, pack, and reposition",
      description:
        "Lower weight makes moving power between vehicle trunk, tent, and basecamp effortless.",
    },
    {
      eyebrow: "Quiet Camps",
      title: "Zero fumes and silent operation",
      description:
        "Keep campsites peaceful while running fridges, lights, and charging stations.",
    },
  ],
  featuresEyebrow: "Built For Basecamp",
  featuresTitle: "Dependable power away from the grid",
  featuresSubtitle:
    "Compact energy storage for multi-day trips and outdoor crews.",
  features: [
    {
      title: "Light-weight build",
      description: "Reduces luggage strain compared to legacy batteries.",
    },
    {
      title: "Phone app status",
      description: "Check remaining runtime before lights out.",
    },
    {
      title: "Steady 12 V delivery",
      description: "Keeps portable refrigeration and pumps running smoothly.",
    },
    {
      title: "Sealed safety",
      description: "No spillable acid inside cars or gear bags.",
    },
    {
      title: "10+ year lifespan",
      description: "Ready for seasons of weekend and holiday trips.",
    },
    {
      title: "Maintenance-free",
      description: "Charge up, pack out, and go.",
    },
  ],
  steps: DEFAULT_STEPS,
  ctaHeading: "Setting up power for your next camp?",
  ctaSubtext:
    "Share your camp appliances and trip duration for a COOLBAT recommendation.",
  relatedLinks: [
    { label: "Battery Packs Overview", href: "/battery-packs" },
    { label: "Adventure-Trip Packs", href: "/battery-packs/adventure-trip" },
    { label: "Solar Battery Packs", href: "/battery-packs/solar" },
    { label: "Contact Involute", href: "/#contact" },
  ],
};

export const ADVENTURE_TRIP_BATTERY_DATA: BatteryPackPageData = {
  slug: "adventure-trip",
  breadcrumb: "Adventure-Trip",
  eyebrow: "COOLBAT · Application Series",
  titleWhite: "Battery Packs for",
  titleGreen: "Adventure Trips",
  description:
    "Rugged, vibration-ready LiFePO4 energy packs engineered for overlanding vehicles, highway expeditions, and remote off-grid routes.",
  ctaPrimary: "Plan Expedition Power",
  envelopeTitle: "Adventure-Trip Envelope",
  specs: [
    { label: "Nominal Voltage", value: "12.8 V / 24 V" },
    { label: "Capacity", value: "60 Ah – 200 Ah" },
    { label: "Chemistry", value: "LiFePO4 (LFP)" },
    { label: "Mechanics", value: "Reinforced mounting & shock care" },
    { label: "Operating Temp", value: "-15 °C to +55 °C" },
    { label: "Monitoring", value: "Smart BMS + Mobile App" },
    { label: "Warranty", value: "5-Year coverage · Made in India" },
  ],
  envelopeNote:
    "Representative envelope. Mounting and charging interfaces are matched to your vehicle.",
  highlights: [
    {
      eyebrow: "Road Resilience",
      title: "Built for rough tracks and long miles",
      description:
        "Structured for corrugation, elevation shifts, and auxiliary expedition loads.",
    },
    {
      eyebrow: "Hybrid Charging",
      title: "Pairs with vehicle charging and folding solar",
      description:
        "Top up on the move or at remote stops with smart BMS protection.",
    },
  ],
  featuresEyebrow: "Built For Overlanding",
  featuresTitle: "Off-grid autonomy for remote routes",
  featuresSubtitle:
    "Engineered for explorers who need predictable power far from service centres.",
  features: [
    {
      title: "Shock-conscious layout",
      description: "Secure internal retention for off-road transit.",
    },
    {
      title: "Wide thermal tolerance",
      description: "Handles mountain chills and desert daytime heat.",
    },
    {
      title: "App diagnostics",
      description: "Monitor pack health and charge state on the trail.",
    },
    {
      title: "5,000+ cycle rating",
      description: "Built for repeated expeditions year after year.",
    },
    {
      title: "Lightweight advantage",
      description: "Helps keep vehicle payload balanced.",
    },
    {
      title: "Made in India",
      description: "Backed by 5-year warranty coverage.",
    },
  ],
  steps: DEFAULT_STEPS,
  ctaHeading: "Outfitting an expedition vehicle?",
  ctaSubtext:
    "Tell us your vehicle electrical setup and target runtime to scope a pack.",
  relatedLinks: [
    { label: "Battery Packs Overview", href: "/battery-packs" },
    { label: "Camping Battery Packs", href: "/battery-packs/camping" },
    { label: "Home Inverter Packs", href: "/battery-packs/inverter" },
    { label: "Contact Involute", href: "/#contact" },
  ],
};

export const BATTERY_PACK_PAGES: Record<BatteryPackSlug, BatteryPackPageData> = {
  inverter: INVERTER_BATTERY_DATA,
  solar: SOLAR_BATTERY_DATA,
  camping: CAMPING_BATTERY_DATA,
  "adventure-trip": ADVENTURE_TRIP_BATTERY_DATA,
};

export const BATTERY_PACK_LINKS = [
  { label: "Home Inverter", href: "/battery-packs/inverter" },
  { label: "Solar", href: "/battery-packs/solar" },
  { label: "Camping", href: "/battery-packs/camping" },
  { label: "Adventure-Trip", href: "/battery-packs/adventure-trip" },
] as const;