export const BRAND = {
  name: "Involute",
  tagline: "Energizing a Better Tomorrow",
  product: "COOLBAT Lithium Battery",
  technology: "Advanced LiFePO4 Technology",
  // website: "www.involutebattery.com",
  // websiteUrl: "https://www.involutebattery.com",
  email: "support@involutebattery.com",
  phone: "+91 8108833882",
  phoneHref: "tel:+918108833882",
  origin: "Made in India",
  linkedinUrl: "https://www.linkedin.com/company/involute-battery/",
  instagramUrl: "https://www.instagram.com/involute.rt/",
  whatsappUrl:
    "https://wa.me/918108833882?text=Hi%20Involute%2C%20I%20have%20an%20inquiry%20about%20COOLBAT%20LiFePO4.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Products", href: "/#applications" },
  { label: "About", href: "/#about" },
  { label: "Careers", href: "/careers" }, // or "/#careers" if it's a section
  { label: "Contact", href: "/#contact" },
] as const;


export const KEY_BENEFITS = [
  {
    id: "lifecycle",
    metric: "5000+",
    title: "Life Cycle",
    subtitle: "Built for years of reliable daily charge and discharge cycles.",
  },
  {
    id: "active-life",
    metric: "10+ Years",
    title: "Active Life",
    subtitle: "Long-term energy storage designed to outlast conventional batteries.",
  },
  {
    id: "app-control",
    metric: "Smart",
    title: "App Control",
    subtitle: "Monitor battery status and manage power conveniently from your phone.",
  },
  {
    id: "maintenance-free",
    metric: "Life Long",
    title: "Maintenance-Free Operation",
    subtitle: "No routine topping up or servicing required throughout its lifetime.",
  },
] as const;

export const APPLICATIONS = [
  {
    id: "home-inverter",
    title: "Home Inverter",
    description: "Dependable backup power for everyday home appliances and comfort.",
  },
  {
    id: "solar",
    title: "Solar",
    description: "Store solar energy cleanly and efficiently for day or night use.",
  },
  {
    id: "camping",
    title: "Camping",
    description: "Portable, lightweight power for outdoor stays and camp essentials.",
  },
  {
    id: "adventure-trip",
    title: "Adventure-Trip",
    description: "Rugged off-grid energy built for road trips and remote travel.",
  },
] as const;

export const TRUST_BADGES = [
  { id: "warranty", label: "5 Year Warranty", detail: "Dependable coverage and peace of mind" },
  { id: "lightweight", label: "Light Weight", detail: "Easy to carry, install, and travel with" },
  { id: "india", label: "Made in India", detail: "Engineered for Indian conditions" },
] as const;
export type BatteryPackSlug =
  | "inverter"
  | "solar"
  | "camping"
  | "adventure-trip";

export interface BatteryPackSpec {
  label: string;
  value: string;
}

export interface BatteryPackProfile {
  slug: BatteryPackSlug;
  label: string;
  href: `/battery-packs/${BatteryPackSlug}`;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  summary: string;
  envelopeTitle: string;
  envelopeNote: string;
  specs: readonly BatteryPackSpec[];
  highlights: readonly string[];
}

export const BATTERY_PACKS: readonly BatteryPackProfile[] = [
  {
    slug: "inverter",
    label: "Home Inverter",
    href: "/battery-packs/inverter",
    eyebrow: "COOLBAT · APPLICATION SERIES",
    titlePrefix: "Battery Packs for",
    titleHighlight: "Home Inverters",
    summary:
      "Quiet, long-cycle LiFePO4 backup packs engineered to replace bulky lead-acid banks with faster recharge recovery and zero acid maintenance.",
    envelopeTitle: "INVERTER PACK ENVELOPE",
    envelopeNote:
      "Representative envelope. Voltage and capacity configurations can be tailored to your inverter platform.",
    specs: [
      { label: "Nominal Voltage", value: "12.8 V / 25.6 V / 48 V" },
      { label: "Capacity Range", value: "100 Ah – 300 Ah" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Cycle Life", value: "5,000+ cycles @ rated DoD" },
      { label: "Operating Temp", value: "0 °C to +55 °C" },
      { label: "Monitoring", value: "Smart BMS + Mobile App" },
      { label: "Origin", value: "Made in India" },
    ],
    highlights: [
      "Drop-in compatibility for common home inverter architectures",
      "Significantly lighter than tubular lead-acid equivalents",
      "Built-in thermal, over-voltage, and short-circuit protection",
    ],
  },
  {
    slug: "solar",
    label: "Solar",
    href: "/battery-packs/solar",
    eyebrow: "COOLBAT · APPLICATION SERIES",
    titlePrefix: "Battery Packs for",
    titleHighlight: "Solar Storage",
    summary:
      "High-efficiency energy storage tuned for daily PV charging, deep overnight discharge, and multi-year residential or commercial autonomy.",
    envelopeTitle: "SOLAR STORAGE ENVELOPE",
    envelopeNote:
      "Representative envelope. Pack architecture scales for hybrid and off-grid solar controllers.",
    specs: [
      { label: "Nominal Voltage", value: "24 V / 48 V / 51.2 V" },
      { label: "Capacity Range", value: "100 Ah – 400 Ah" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Round-Trip Eff.", value: "Up to 95%" },
      { label: "Operating Temp", value: "-10 °C to +55 °C" },
      { label: "Telemetry", value: "Smart BMS, App & comms ready" },
      { label: "Warranty", value: "5-Year coverage" },
    ],
    highlights: [
      "Handles frequent partial state-of-charge solar cycles",
      "Compact rack or floor-friendly enclosure options",
      "Maintenance-free operation with zero watering",
    ],
  },
  {
    slug: "camping",
    label: "Camping",
    href: "/battery-packs/camping",
    eyebrow: "COOLBAT · APPLICATION SERIES",
    titlePrefix: "Battery Packs for",
    titleHighlight: "Camping",
    summary:
      "Portable, low-weight LiFePO4 power built for lighting, refrigeration, and device charging without generator noise or fumes.",
    envelopeTitle: "CAMPING PACK ENVELOPE",
    envelopeNote:
      "Representative envelope. Final enclosure I/O depends on your camp setup.",
    specs: [
      { label: "Nominal Voltage", value: "12.8 V" },
      { label: "Capacity Range", value: "40 Ah – 150 Ah" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Form Factor", value: "Lightweight portable" },
      { label: "Operating Temp", value: "-10 °C to +50 °C" },
      { label: "App Control", value: "State-of-charge & health view" },
      { label: "Service", value: "Sealed, maintenance-free" },
    ],
    highlights: [
      "Easy to lift, pack, and reposition at camp",
      "Stable output voltage for 12 V fridges and pumps",
      "Clean, silent operation for overnight stays",
    ],
  },
  {
    slug: "adventure-trip",
    label: "Adventure-Trip",
    href: "/battery-packs/adventure-trip",
    eyebrow: "COOLBAT · APPLICATION SERIES",
    titlePrefix: "Battery Packs for",
    titleHighlight: "Adventure Trips",
    summary:
      "Vibration-resilient off-grid energy packs for overlanding vehicles, remote expeditions, and auxiliary expedition gear.",
    envelopeTitle: "EXPEDITION ENVELOPE",
    envelopeNote:
      "Representative envelope. Mounting and harness specs are confirmed per build.",
    specs: [
      { label: "Nominal Voltage", value: "12.8 V / 24 V" },
      { label: "Capacity Range", value: "60 Ah – 200 Ah" },
      { label: "Chemistry", value: "LiFePO4 (LFP)" },
      { label: "Mechanics", value: "Reinforced mounting & shock care" },
      { label: "Operating Temp", value: "-15 °C to +55 °C" },
      { label: "BMS", value: "Integrated protection + App" },
      { label: "Origin", value: "Engineered in India" },
    ],
    highlights: [
      "Built for corrugated roads and long transit intervals",
      "Pairs cleanly with alternator DC-DC and portable solar",
      "10+ year active design life for multi-season travel",
    ],
  },
] as const;

export const BATTERY_PACK_LINKS = BATTERY_PACKS.map(({ label, href }) => ({
  label,
  href,
}));