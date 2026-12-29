import type { Metadata } from "next";
import ProductTemplate from "@/components/ProductTemplate";
import { BRAND } from "@/data/coolbat";
import { PRODUCT_PAGES } from "@/data/products";

const data = PRODUCT_PAGES["telemetry-logger"];

export const metadata: Metadata = {
  title: `${data.breadcrumb} | ${BRAND.name}`,
  description: data.description,
};

export default function TelemetryLoggerPage() {
  return <ProductTemplate data={data} />;
}