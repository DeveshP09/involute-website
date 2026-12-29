export type CareerDepartment =
  | "All"
  | "Battery & BMS Engineering"
  | "Testing & Quality"
  | "Manufacturing & Supply Chain"
  | "Growth & Customer Support";

export interface JobRole {
  id: string;
  title: string;
  department: Exclude<CareerDepartment, "All">;
  location: string;
  type: "Full-time" | "Internship";
  experience: string;
  summary: string;
}

export const CAREER_PILLARS = [
  {
    title: "Real Hardware Ownership",
    description:
      "Work directly on COOLBAT LiFePO4 packs—from cell matching and BMS tuning to field validation.",
  },
  {
    title: "Quality Over Shortcuts",
    description:
      "Safety margins, documentation, and repeatable end-of-line testing are built into how we ship.",
  },
  {
    title: "Built for Indian Conditions",
    description:
      "Solve practical thermal, grid, and mobility challenges across home backup, solar, camping, and overland travel.",
  },
] as const;

export const HIRING_PROCESS = [
  {
    step: "01",
    title: "Portfolio & Resume Review",
    detail: "We look for hands-on fundamentals, schematics, test logs, or real shipping experience.",
  },
  {
    step: "02",
    title: "Technical / Domain Deep Dive",
    detail: "A practical conversation around pack architecture, diagnostics, or operations.",
  },
  {
    step: "03",
    title: "Team & Culture Fit",
    detail: "Meet cross-functional teammates to align on pace, accountability, and standards.",
  },
  {
    step: "04",
    title: "Offer & Onboarding",
    detail: "Clear scope, transparent expectations, and fast ramp-up with the engineering team.",
  },
] as const;

export const OPEN_ROLES: readonly JobRole[] = [
  {
    id: "battery-pack-engineer",
    title: "Battery Pack Design Engineer (LiFePO4)",
    department: "Battery & BMS Engineering",
    location: "India (Hybrid / On-site)",
    type: "Full-time",
    experience: "2–5 yrs",
    summary:
      "Own pack layout, busbar/interconnect design, thermal considerations, and DVP validation for inverter and solar series.",
  },
  {
    id: "bms-firmware-engineer",
    title: "Embedded / BMS Firmware Engineer",
    department: "Battery & BMS Engineering",
    location: "India (Hybrid / On-site)",
    type: "Full-time",
    experience: "2–5 yrs",
    summary:
      "Develop state-of-charge/health estimation, fault protections, and mobile app telemetry interfaces.",
  },
  {
    id: "test-validation-engineer",
    title: "Battery Testing & Reliability Engineer",
    department: "Testing & Quality",
    location: "On-site",
    type: "Full-time",
    experience: "1–4 yrs",
    summary:
      "Run cycle-life, thermal soak, protection trip, and incoming cell QC protocols with traceable reports.",
  },
  {
    id: "mfg-process-engineer",
    title: "Manufacturing & Process Engineer",
    department: "Manufacturing & Supply Chain",
    location: "On-site",
    type: "Full-time",
    experience: "3–6 yrs",
    summary:
      "Standardize assembly fixtures, spot/laser welding QA, supplier audits, and end-of-line throughput.",
  },
  {
    id: "ev-battery-intern",
    title: "Battery & Electronics Intern",
    department: "Testing & Quality",
    location: "On-site / Hybrid",
    type: "Internship",
    experience: "0–1 yr",
    summary:
      "Assist with data logging, pack teardown analysis, BMS bench checks, and technical documentation.",
  },
  {
    id: "application-sales-lead",
    title: "Solar & Inverter Channel Specialist",
    department: "Growth & Customer Support",
    location: "India (Field / Remote)",
    type: "Full-time",
    experience: "2–5 yrs",
    summary:
      "Partner with installers, dealers, and expedition outfitters to match COOLBAT packs to real load profiles.",
  },
];