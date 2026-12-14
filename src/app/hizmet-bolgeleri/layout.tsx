import { COMPANY_INFO } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Hizmet Bölgelerimiz | ${COMPANY_INFO.name}`,
  description: `İstanbul Avrupa Yakası’nda PVC pencere, alüminyum doğrama, cam balkon ve sineklik montajında hizmet verdiğimiz bölgeler.`,
};

export default function RegionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
