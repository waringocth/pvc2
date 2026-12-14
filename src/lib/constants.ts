// ============================================================
//  Firma Sabitleri — PVC Pencere & Doğrama
// ============================================================

export const COMPANY_INFO = {
  name: "avrupapvc.com",
  shortName: "avrupapvc.com",
  slogan: "Kaliteli PVC Çözümler, Güvenilir Montaj",
  description:
    "Yılların deneyimi ile PVC pencere, kapı, alüminyum doğrama ve cam balkon sistemlerinde profesyonel çözümler sunuyoruz.",
  phone: "+905306420260",
  phoneFormatted: "+90 530 642 02 60",
  whatsapp: "+905306420260",
  whatsappFormatted: "+90 530 642 02 60",
  address: "İstanbul Avrupa Yakası",
  mapEmbedUrl: "https://www.google.com/maps?q=%C4%B0stanbul%20Avrupa%20Yakas%C4%B1&output=embed",
  workingHours: {
    mondayThroughSaturday: "08:00 – 19:30",
    sunday: "Kapalı",
  },
  socialMedia: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  founded: "2010",
  experience: "15+",
  projectsCompleted: "5000+",
  satisfiedCustomers: "4500+",
} as const;

// ============================================================
//  Hizmet Listesi
// ============================================================

export const SERVICES = [
  {
    id: "pvc-pencere",
    title: "PVC Pencere",
    shortTitle: "PVC Pencere",
    slug: "pvc-pencere",
    href: "/hizmetlerimiz/pvc-pencere",
    icon: "WindowIcon",
    description:
      "Enerji tasarruflu, ses yalıtımlı ve uzun ömürlü PVC pencere sistemleri. Tek cam, çift cam ve üç cam seçenekleri ile her ihtiyaca uygun çözüm.",
    shortDescription: "Enerji tasarruflu ve ses yalıtımlı PVC pencere sistemleri",
    features: [
      "A+ Enerji Sınıfı",
      "3 Katman Ses Yalıtımı",
      "10 Yıl Garanti",
      "UV Dayanımlı Profil",
      "Çeşitli Renk Seçenekleri",
    ],
    imageAlt: "PVC pencere sistemi",
  },
  {
    id: "pvc-kapi-surme-kapi",
    title: "PVC Kapı & Sürmeli Kapı",
    shortTitle: "PVC Kapı",
    slug: "pvc-kapi-surme-kapi",
    href: "/hizmetlerimiz/pvc-kapi-surme-kapi",
    icon: "DoorOpen",
    description:
      "Yüksek güvenlikli kilit sistemleri ve estetik tasarımı bir arada sunan PVC kapı ve sürmeli kapı çözümleri.",
    shortDescription: "Güvenlikli PVC giriş kapıları ve sürmeli balkon kapıları",
    features: [
      "Çok Noktalı Kilit",
      "Isı ve Ses Yalıtımı",
      "Çeşitli Kasa Genişlikleri",
      "Sürgülü & Kanatlı Seçenekler",
      "Renk Yelpazesi",
    ],
    imageAlt: "PVC kapı ve sürmeli kapı sistemi",
  },
  {
    id: "aluminyum-dograma",
    title: "Alüminyum Doğrama",
    shortTitle: "Alüminyum Doğrama",
    slug: "aluminyum-dograma",
    href: "/hizmetlerimiz/aluminyum-dograma",
    icon: "Building2",
    description:
      "Konutlar ve ticari binalar için yüksek dayanımlı, estetik alüminyum doğrama ve cephe sistemleri.",
    shortDescription: "Dayanıklı ve şık alüminyum pencere & kapı sistemleri",
    features: [
      "Thermal Break Sistem",
      "Geniş Renk Skalası",
      "Ticari & Konut Uygulamaları",
      "Yüksek Statik Dayanım",
      "Anodize & Boya Seçenekleri",
    ],
    imageAlt: "Alüminyum doğrama sistemi",
  },
  {
    id: "cam-balkon",
    title: "Cam Balkon",
    shortTitle: "Cam Balkon",
    slug: "cam-balkon",
    href: "/hizmetlerimiz/cam-balkon",
    icon: "PanelTop",
    description:
      "Balkonlarınızı dört mevsim kullanılabilir yaşam alanına dönüştüren, şık tasarımlı cam balkon sistemleri.",
    shortDescription: "Balkonlarınızı dört mevsim kullanılabilir alana çevirin",
    features: [
      "Çerçevesiz & Çerçeveli Sistem",
      "Temperli Emniyet Camı",
      "Katlanır & Sürme Modeller",
      "Rüzgar & Yağmur Sızdırmaz",
      "Kolay Temizlik",
    ],
    imageAlt: "Cam balkon sistemi",
  },
  {
    id: "sineklik",
    title: "Sineklik",
    shortTitle: "Sineklik",
    slug: "sineklik",
    href: "/hizmetlerimiz/sineklik",
    icon: "Grid",
    description:
      "Pencere ve kapılarınıza özel üretilen, dayanıklı ve estetik sineklik sistemleri.",
    shortDescription: "Pencere ve kapılarınıza özel sineklik sistemleri",
    features: [
      "Fiber Cam Ağ",
      "Alüminyum Çerçeve",
      "Plise & Rulo Seçenekleri",
      "Tüm Pencere Ölçülerine Uygun",
      "Uzun Ömürlü Malzeme",
    ],
    imageAlt: "Sineklik sistemi",
  },
  {
    id: "kesif-montaj",
    title: "Keşif & Montaj",
    shortTitle: "Keşif & Montaj",
    slug: "kesif-montaj",
    href: "/hizmetlerimiz/kesif-montaj",
    icon: "Wrench",
    description:
      "Ücretsiz keşif hizmetimiz ile ölçü alımından montaj tamamlanmasına kadar tüm süreci profesyonelce yönetiyoruz.",
    shortDescription: "Ücretsiz keşif ve profesyonel montaj hizmeti",
    features: [
      "Ücretsiz Keşif",
      "Uzman Montaj Ekibi",
      "Garanti Sonrası Destek",
      "Temiz & Düzenli Çalışma",
      "Hızlı Teslim",
    ],
    imageAlt: "Keşif ve montaj hizmeti",
  },
] as const;

// ============================================================
//  SSS (Sık Sorulan Sorular)
// ============================================================

export const FAQS = [
  {
    id: "faq-1",
    question: "PVC pencere değişimi ne kadar sürer?",
    answer:
      "Konut ölçeğinde standart bir pencere değişimi genellikle 1-2 gün içinde tamamlanır. Büyük projelerde süre proje kapsamına göre değişir.",
  },
  {
    id: "faq-2",
    question: "Keşif hizmetiniz ücretli mi?",
    answer:
      "Hayır, keşif hizmetimiz tamamen ücretsizdir. Uzmanlarımız belirlenen saatte gelir, ölçüm alır ve size en uygun çözümü önerir.",
  },
  {
    id: "faq-3",
    question: "Hangi bölgelere hizmet veriyorsunuz?",
    answer:
      "Bölgemizdeki tüm ilçe ve semtlere hizmet vermekteyiz. Detaylı bilgi için bizi arayabilirsiniz.",
  },
  {
    id: "faq-4",
    question: "PVC pencereler için garanti süresi nedir?",
    answer:
      "Tüm PVC pencere ve kapı sistemlerimiz için 10 yıl ürün garantisi, 2 yıl montaj garantisi sunuyoruz.",
  },
  {
    id: "faq-5",
    question: "Cam balkon sistemleri kışın yeterince yalıtım sağlar mı?",
    answer:
      "Evet, doğru cam seçimi (ısıcam veya çift cam) ile cam balkon sistemleri kışın yeterli ısı yalıtımı sağlar ve balkonunuzu dört mevsim kullanılabilir hale getirir.",
  },
  {
    id: "faq-6",
    question: "Eski pencerelerin sökülmesi ve atık malzemelerin kaldırılması dahil mi?",
    answer:
      "Evet, montaj hizmetimize eski doğramaların sökülmesi ve atıkların uzaklaştırılması dahildir.",
  },
] as const;

// ============================================================
//  İletişim Bilgileri (Dizi formatı)
// ============================================================

export const CONTACT_INFO = [
  {
    type: "phone" as const,
    label: "Telefon",
    value: COMPANY_INFO.phone,
    href: `tel:${COMPANY_INFO.phone}`,
  },
  {
    type: "whatsapp" as const,
    label: "WhatsApp",
    value: COMPANY_INFO.whatsappFormatted,
    href: `https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, "")}`,
  },
  {
    type: "address" as const,
    label: "Adres",
    value: COMPANY_INFO.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.address)}`,
  },
] as const;

// ============================================================
//  Referans / İstatistikler
// ============================================================

export const STATS = [
  { label: "Yıllık Deneyim", value: COMPANY_INFO.experience, suffix: "" },
  { label: "Tamamlanan Proje", value: COMPANY_INFO.projectsCompleted, suffix: "" },
  { label: "Mutlu Müşteri", value: COMPANY_INFO.satisfiedCustomers, suffix: "" },
  { label: "Garanti Yılı", value: "10", suffix: "" },
] as const;

// ============================================================
//  Navigasyon
// ============================================================

export const NAV_LINKS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  {
    label: "Hizmetlerimiz",
    href: "/hizmetlerimiz",
    children: SERVICES.map((s) => ({ label: s.title, href: s.href })),
  },
  { label: "Hizmet Bölgeleri", href: "/hizmet-bolgeleri" },
  { label: "İletişim", href: "/iletisim" },
] as const;
