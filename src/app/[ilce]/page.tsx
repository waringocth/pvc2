import { notFound } from "next/navigation";
import { districtsData } from "@/lib/districts-data";
import { Metadata } from "next";
import DistrictClient from "./DistrictClient";

interface Props {
  params: { ilce: string };
}

export function generateStaticParams() {
  return districtsData.map((d) => ({
    ilce: d.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const district = districtsData.find((d) => d.slug === params.ilce);
  
  if (!district) {
    return {
      title: "Sayfa Bulunamadı",
    };
  }

  return {
    title: district.metaTitle,
    description: district.metaDescription,
  };
}

export default function DistrictPage({ params }: Props) {
  const district = districtsData.find((d) => d.slug === params.ilce);

  if (!district) {
    notFound();
  }

  return <DistrictClient district={district} />;
}
