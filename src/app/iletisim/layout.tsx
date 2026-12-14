import { COMPANY_INFO } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `İletişim | ${COMPANY_INFO.name}`,
  description: `${COMPANY_INFO.name} iletişim bilgileri. Ücretsiz keşif ve fiyat teklifi almak için bize ulaşın.`,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
