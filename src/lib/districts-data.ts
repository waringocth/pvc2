import { COMPANY_INFO } from "./constants";

export interface DistrictData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
}

const rawDistricts = [
  { slug: "basaksehir", name: "Başakşehir" },
  { slug: "esenyurt", name: "Esenyurt" },
  { slug: "beylikduzu", name: "Beylikdüzü" },
  { slug: "avcilar", name: "Avcılar" },
  { slug: "kucukcekmece", name: "Küçükçekmece" },
  { slug: "bagcilar", name: "Bağcılar" },
  { slug: "bahcelievler", name: "Bahçelievler" },
  { slug: "gungoren", name: "Güngören" },
  { slug: "zeytinburnu", name: "Zeytinburnu" },
  { slug: "bakirkoy", name: "Bakırköy" },
  { slug: "gaziosmanpasa", name: "Gaziosmanpaşa" },
  { slug: "sultangazi", name: "Sultangazi" },
  { slug: "esenler", name: "Esenler" },
  { slug: "sisli", name: "Şişli" },
  { slug: "kagithane", name: "Kağıthane" },
];

export const districtsData: DistrictData[] = rawDistricts.map((d) => ({
  ...d,
  metaTitle: `${d.name} PVC Pencere ve Doğrama | Ücretsiz Keşif — ${COMPANY_INFO.name}`,
  metaDescription: `${d.name} bölgesinde PVC pencere, alüminyum doğrama, cam balkon ve sineklik satış ve montaj hizmeti. Ücretsiz keşif için hemen arayın.`,
}));
