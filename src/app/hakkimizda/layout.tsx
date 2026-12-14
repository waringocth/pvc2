import { COMPANY_INFO } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Hakkımızda | ${COMPANY_INFO.name}`,
  description: `${COMPANY_INFO.name} hakkında bilgi alın. Deneyimimiz, misyonumuz ve değerlerimizle İstanbul Avrupa Yakası’nda güvenilir PVC doğrama çözümleri sunuyoruz.`,
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
