import type { Metadata } from "next";
import ProductTemplate from "@/components/ProductTemplate";
import { BRAND } from "@/data/coolbat";
import { PRODUCT_PAGES } from "@/data/products";

const data = PRODUCT_PAGES["smart-bms"];

export const metadata: Metadata = {
  title: `${data.breadcrumb} | ${BRAND.name}`,
  description: data.description,
};

export default function SmartBmsPage() {
  return <ProductTemplate data={data} />;
}