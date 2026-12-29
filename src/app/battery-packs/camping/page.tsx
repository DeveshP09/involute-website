import type { Metadata } from "next";
import BatteryPackTemplate from "@/components/BatteryPackTemplate";
import { BRAND } from "@/data/coolbat";
import { BATTERY_PACK_PAGES } from "@/data/batteryPacks";

const data = BATTERY_PACK_PAGES.camping;

export const metadata: Metadata = {
  title: `${data.breadcrumb} Battery Packs | ${BRAND.name}`,
  description: data.description,
};

export default function CampingBatteryPackPage() {
  return <BatteryPackTemplate data={data} />;
}