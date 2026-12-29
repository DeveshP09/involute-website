import type { Metadata } from "next";

import { BRAND } from "@/data/coolbat";
import CareersBoard from "@/components/CareersBoard";

export const metadata: Metadata = {
  title: `Careers | ${BRAND.name}`,
  description: `Explore engineering, testing, manufacturing, and growth roles at ${BRAND.name}.`,
};

export default function CareersPage() {
  return <CareersBoard />;
}