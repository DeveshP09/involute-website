import type { Metadata } from "next";
import ProductTemplate from "@/components/ProductTemplate";
import { BRAND } from "@/data/coolbat";
import { PRODUCT_PAGES } from "@/data/products";

const data = PRODUCT_PAGES["power-distribution"];

export const metadata: Metadata = {
  title: `${data.breadcrumb} | ${BRAND.name}`,
  description: data.description,
};

export default function PowerDistributionPage() {
  return <ProductTemplate data={data} />;
}