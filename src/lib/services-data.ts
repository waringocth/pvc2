export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  mainContent: {
    intro: string;
    advantages: { title: string; text: string };
    usageAreas: { title: string; text: string };
    selectionTips: { title: string; text: string };
    models: { title: string; text: string };
    whyUs: { title: string; text: string };
    freeInspection: { title: string; text: string };
  };
  faq: { question: string; answer: string }[];
  icon: string;
  features: string[];
}

export const servicesData: Record<string, ServiceData> = {
  "pvc-pencere": {
    slug: "pvc-pencere",
    title: "PVC Pencere",
    shortTitle: "PVC Pencere",
    metaTitle: "PVC Pencere Sistemleri İstanbul | Ücretsiz Keşif",
    metaDescription: "İstanbul Avrupa Yakası’nda PVC pencere sistemleri için kaliteli, dayanıklı ve estetik çözümler. Ücretsiz keşif ve profesyonel montaj için hemen teklif alın.",
    heroDescription: "Isı ve ses yalıtımı sağlayan, uzun ömürlü PVC pencere çözümleri. İstanbul Avrupa Yakası’nda satış ve montaj hizmeti.",
    mainContent: {
      intro: "PVC pencere sistemleri, günümüzde hem konutlarda hem de ticari alanlarda en çok tercih edilen doğrama çözümleri arasında yer almaktadır. Dayanıklılığı, yüksek ısı ve ses yalıtımı sağlaması, uzun ömürlü kullanımı ve estetik görünümü sayesinde yeni yapılarda ve tadilat projelerinde sıklıkla tercih edilir.",
      advantages: {
        title: "Avantajları Nelerdir?",
        text: "Yüksek yalıtım performansı sayesinde hem yaz hem kış enerji tasarrufu sağlar. İç mekandaki ısının korunmasına yardımcı olurken dışarıdan gelen sıcak veya soğuk havayı minimum seviyeye indirir. Dış ortamdan gelen gürültüyü azaltarak daha konforlu yaşam alanları oluşturur. Uzun ömürlü olması ve bakım gerektirmemesi de önemli avantajlar sunar."
      },
      usageAreas: {
        title: "Kullanım Alanları",
        text: "Evlerde, ofislerde, mağazalarda, apartman dairelerinde ve villalarda güvenle kullanılabilir. Hem yeni yapılan projelerde hem de eski doğramaların yenilenmesinde dayanıklılığı ve estetiğiyle ön plana çıkarak sıklıkla tercih edilir."
      },
      selectionTips: {
        title: "Seçim Yaparken Nelere Dikkat Edilmeli?",
        text: "Profil kalitesi, cam yapısı, yalıtım özellikleri ve işçilik büyük önem taşır. Doğru ürün seçimi kadar doğru montaj da sistemin performansını doğrudan etkiler. Bu nedenle profesyonel bir keşif hizmeti almak, ileriye dönük büyük bir avantaj sağlar."
      },
      models: {
        title: "Modeller ve Çözümler",
        text: "Tek açılım, çift açılım, sürme sistemler ve geniş camlı çözümler gibi farklı alternatifler bulunmaktadır. Kullanım alanına göre doğru model tercih edildiğinde hem estetik hem fonksiyonel açıdan maksimum verim alınır ve mekânın ihtiyaçları tam olarak karşılanır."
      },
      whyUs: {
        title: "Neden Bizi Tercih Etmelisiniz?",
        text: "Avrupa PVC olarak, en kaliteli profilleri uzman montaj ekibimizle birleştirerek uzun yıllar sorunsuz kullanabileceğiniz sistemler kuruyoruz. Müşteri memnuniyetini her zaman ön planda tutuyor ve garantili hizmet anlayışıyla çalışıyoruz."
      },
      freeInspection: {
        title: "Ücretsiz Keşif ve Montaj",
        text: "Hizmet verdiğimiz ilçelere ücretsiz keşif hizmetimiz bulunmaktadır. Uzman ekibimiz adresinize gelip yerinde ölçü alarak size en uygun çözümü ve detaylı fiyatı sunar."
      }
    },
    features: ["Yüksek ısı yalıtımı", "Ses izolasyonu", "Uzun ömürlü kullanım", "Bakım gerektirmez"],
    icon: "Window",
    faq: [
      { question: "PVC pencere ne kadar dayanıklıdır?", answer: "Kaliteli malzeme kullanıldığında uzun yıllar sorunsuz şekilde kullanılabilir. Dış etkenlere karşı dayanıklıdır ve bakım gereksinimi oldukça düşüktür." },
      { question: "PVC pencere ısı yalıtımı sağlar mı?", answer: "Evet, PVC pencere sistemleri yüksek ısı yalıtımı sağlar. Doğru cam ve profil seçimi ile enerji tasarrufu elde edilir." },
      { question: "PVC pencere montajı ne kadar sürer?", answer: "Montaj süresi uygulanacak alanın büyüklüğüne göre değişir ancak genellikle aynı gün içinde tamamlanabilir." },
      { question: "PVC pencere fiyatları neye göre belirlenir?", answer: "Fiyatlar pencerenin ölçüsüne, kullanılan profil ve cam kalitesine, modeline ve uygulama alanına göre değişiklik gösterir." },
      { question: "PVC pencere eski doğrama yerine uygulanabilir mi?", answer: "Evet, eski pencere sistemleri sökülerek yerine PVC pencere sistemleri kolaylıkla uygulanabilir." }
    ]
  },
  "pvc-kapi-surme-kapi": {
    slug: "pvc-kapi-surme-kapi",
    title: "PVC Kapı & Sürme Kapı",
    shortTitle: "PVC Kapı",
    metaTitle: "PVC Kapı ve Sürme Kapı Sistemleri İstanbul | Ücretsiz Keşif",
    metaDescription: "İstanbul Avrupa Yakası’nda PVC kapı ve sürme kapı sistemleri. Alan tasarrufu sağlayan modern çözümler, ücretsiz keşif ve profesyonel montaj.",
    heroDescription: "Kullanışlı ve dayanıklı PVC kapı ve sürme sistemleri. Alanınıza özel çözümler için ücretsiz keşif.",
    mainContent: {
      intro: "PVC kapı ve sürme kapı sistemleri, modern yapılarda hem estetik hem de fonksiyonel çözümler sunar. Dar alanlarda alan tasarrufu sağlayan sürme sistemler, geniş geçişler için ise dayanıklı PVC kapılar tercih sebebidir.",
      advantages: {
        title: "Avantajları Nelerdir?",
        text: "Alan tasarrufu sağlaması, dayanıklı yapısı ve kolay kullanımı ile öne çıkar. Isı ve ses yalıtımına büyük ölçüde katkı sağlar, ayrıca temizliği ve bakımı oldukça kolaydır. Farklı renk ve model seçenekleri sayesinde her türlü mimari yapıya ve dekorasyona kusursuz uyum sağlar."
      },
      usageAreas: {
        title: "Kullanım Alanları",
        text: "Balkon kapıları, mutfak geçişleri, teras kapıları, oda arası geçişler ve ofis bölmelerinde yaygın olarak kullanılmaktadır. Ayrıca ticari alanlarda şık ve işlevsel bir giriş sağlamak amacıyla da tercih edilmektedir."
      },
      selectionTips: {
        title: "Seçim Yaparken Nelere Dikkat Edilmeli?",
        text: "Açılım tipi, profil kalitesi, kilit sistemi ve ölçü doğruluğu kullanım ömrü açısından büyük önem taşır. Alanın kullanım amacına göre sürme veya kanatlı sistem arasında doğru bir tercih yapılmalıdır."
      },
      models: {
        title: "Modeller ve Çözümler",
        text: "Tek kanatlı, çift kanatlı, sürme ve katlanır kapı sistemleri gibi birçok kullanışlı model mevcuttur. Avrupa PVC olarak mekânınızın genişliğine ve ihtiyacınıza en uygun modeli belirleyerek ideal çözümü sunuyoruz."
      },
      whyUs: {
        title: "Neden Bizi Tercih Etmelisiniz?",
        text: "Avrupa PVC olarak, yüksek güvenlikli kilit sistemleri ve dış etkilere karşı son derece sağlam profillerle evinizi güvence altına alıyoruz. Deneyimli ekibimizle hızlı ve sorunsuz bir montaj süreci gerçekleştiriyoruz."
      },
      freeInspection: {
        title: "Ücretsiz Keşif ve Montaj",
        text: "İstanbul Avrupa Yakası’nda sunduğumuz ücretsiz keşif hizmetimizle mekânınızı değerlendiriyoruz. Uzmanlarımız yerinde inceleme yaparak ihtiyaçlarınızı belirler ve en uygun kapı sistemini size projelendirir."
      }
    },
    features: ["Alan tasarrufu", "Kolay kullanım", "Isı yalıtımı", "Çoklu model seçeneği"],
    icon: "DoorOpen",
    faq: [
      { question: "Sürme kapı sistemi hangi alanlarda tercih edilir?", answer: "Balkonlar, teraslar ve dar geçişlerde alan tasarrufu sağladığı için sürme kapı sistemleri tercih edilir." },
      { question: "PVC kapılar güvenli midir?", answer: "Evet, kaliteli kilit sistemleri ile donatılan PVC kapılar yüksek güvenlik sağlar." },
      { question: "Özel ölçülerde PVC kapı yapılabilir mi?", answer: "Evet, keşif sonrası alınan ölçülere göre özel üretim yapılmaktadır." },
      { question: "PVC kapı fiyatları neye göre belirlenir?", answer: "Ölçü, model, profil kalitesi ve kilit sistemine göre fiyatlandırma yapılır." },
      { question: "Montaj sonrası garanti var mı?", answer: "Evet, tüm uygulamalarımızda işçilik garantisi sunulmaktadır." }
    ]
  },
  "aluminyum-dograma": {
    slug: "aluminyum-dograma",
    title: "Alüminyum Doğrama",
    shortTitle: "Alüminyum Doğrama",
    metaTitle: "Alüminyum Doğrama Sistemleri İstanbul | Ücretsiz Keşif",
    metaDescription: "İstanbul Avrupa Yakası’nda modern alüminyum doğrama sistemleri. Estetik ve dayanıklı çözümler, ücretsiz keşif ve profesyonel montaj.",
    heroDescription: "Modern ve dayanıklı alüminyum doğrama sistemleri ile estetik çözümler. Konut ve ticari projeler için İstanbul Avrupa Yakası’nda hizmet.",
    mainContent: {
      intro: "Alüminyum doğrama sistemleri, özellikle ticari yapılarda, rezidanslarda ve modern konutlarda yaygın olarak tercih edilmektedir. Hafif yapısı, yüksek dayanımı ve geniş renk seçenekleri ile hem estetik hem de fonksiyonel çözümler sunar.",
      advantages: {
        title: "Avantajları Nelerdir?",
        text: "Hafif ve sağlam yapısı sayesinde binalara ekstra yük bindirmeden geniş açıklıklarda kullanım imkânı sunar. Korozyona karşı üst düzeyde dayanıklıdır, zorlu hava koşullarında bile uzun yıllar boyunca şeklini ve rengini ilk günkü gibi korur. Ayrıca, farklı renk ve özel kaplama seçenekleri ile her mimari tarza ve tasarıma uyum sağlar."
      },
      usageAreas: {
        title: "Kullanım Alanları",
        text: "Ofis binaları, alışveriş merkezleri, modern konutlar, villalar, hastaneler ve ticari yapılarda yoğun olarak kullanılır. Özellikle büyük cam yüzeyler gerektiren modern cephe projelerinde mimarlara en ideal çözümü sunar."
      },
      selectionTips: {
        title: "Seçim Yaparken Nelere Dikkat Edilmeli?",
        text: "Alüminyum doğramalarda profil et kalınlığı, yüzey kaplama kalitesi ve kullanılan bağlantı elemanlarının sağlamlığı büyük önem taşır. Uygulama yapılacak alanın cephe yönü ve maruz kalacağı rüzgar yüküne göre doğru profil sistemi titizlikle seçilmelidir."
      },
      models: {
        title: "Modeller ve Çözümler",
        text: "İhtiyaca yönelik olarak sürme, kanatlı, sabit pencere ve giydirme cephe sistemleri gibi çeşitli modeller mevcuttur. Isı köprüsünü kesen (thermal break) özel sistemler, enerji verimliliği açısından çok büyük avantaj sağlar."
      },
      whyUs: {
        title: "Neden Bizi Tercih Etmelisiniz?",
        text: "Uzman kadromuzla, projenizin yapısına ve ihtiyacına uygun en ideal alüminyum doğrama sistemlerini özel olarak tasarlıyor ve uyguluyoruz. Tüm montaj sürecinde titiz işçilik ve yüksek kaliteli malzeme kullanım garantisi veriyoruz."
      },
      freeInspection: {
        title: "Ücretsiz Keşif ve Montaj",
        text: "Projenizi yerinde incelemek, ölçü almak ve bütçenize uygun ücretsiz fiyat teklifi sunmak için saha uzmanlarımız her zaman hizmetinizdedir. Talebinize göre en kısa sürede keşif randevusu oluşturuyoruz."
      }
    },
    features: ["Hafif ve dayanıklı", "Korozyona dirençli", "Geniş renk skalası", "Modern görünüm"],
    icon: "Building2",
    faq: [
      { question: "Alüminyum ile PVC doğrama arasındaki fark nedir?", answer: "Alüminyum daha hafif ve sağlamdır, büyük açıklıklarda tercih edilir. PVC ise daha yüksek ısı yalıtımı sağlar ve ekonomik bir seçenektir." },
      { question: "Alüminyum doğrama bakım gerektirir mi?", answer: "Minimum bakım gerektirir. Yılda birkaç kez temizlenmesi yeterlidir." },
      { question: "Renk seçeneği var mı?", answer: "Evet, RAL renk skalasında pek çok renk seçeneği mevcuttur." },
      { question: "Alüminyum doğrama montajı ne kadar sürer?", answer: "Proje büyüklüğüne göre değişmekle birlikte çoğu uygulama 1-2 gün içinde tamamlanır." },
      { question: "Garanti süresi ne kadardır?", answer: "Tüm alüminyum doğrama uygulamalarında işçilik garantisi verilmektedir." }
    ]
  },
  "cam-balkon": {
    slug: "cam-balkon",
    title: "Cam Balkon",
    shortTitle: "Cam Balkon",
    metaTitle: "Cam Balkon Sistemleri İstanbul | Ücretsiz Keşif",
    metaDescription: "Cam balkon sistemleri ile balkonunuzu dört mevsim kullanın. İstanbul Avrupa Yakası’nda ücretsiz keşif ve uygun fiyatlı cam balkon çözümleri.",
    heroDescription: "Balkonlarınızı dört mevsim kullanabileceğiniz şık ve sağlam cam balkon sistemleri. Ücretsiz keşif ile size özel çözümler.",
    mainContent: {
      intro: "Cam balkon sistemleri, balkonları dört mevsim kullanılabilir hale getiren modern ve estetik çözümler sunar. Rüzgar, yağmur, toz ve dış etkenlere karşı koruma sağlarken aynı zamanda yaşam alanınızı genişletir.",
      advantages: {
        title: "Avantajları Nelerdir?",
        text: "Balkonları dış mekandan izole ederek her türlü hava şartından koruma sağlar ve evin kullanım alanını fonksiyonel olarak artırır. Isı yalıtımına katkıda bulunarak enerji tasarrufu sağlarken, içeriye rüzgar, yağmur ve toz girişini engeller. Katlanır cam sistemleri sayesinde hava güzel olduğunda balkon tamamen açılarak ferah bir açık alan olarak da kullanılmaya devam edilebilir."
      },
      usageAreas: {
        title: "Kullanım Alanları",
        text: "Apartman dairelerinde, rezidanslarda, müstakil villalarda ve restoran, kafe gibi ticari alanlarda sıklıkla kullanılmaktadır. Balkon kapatma işleminin yanı sıra teras kapama ve kış bahçesi oluşturma projelerinde de estetik bir tercih olarak öne çıkar."
      },
      selectionTips: {
        title: "Seçim Yaparken Nelere Dikkat Edilmeli?",
        text: "Sistemde kullanılan camın kalitesi, kalınlığı, profilin alüminyum yapısı ve montaj işçiliği sistemin ömrü açısından çok büyük önem taşır. Olası darbelere karşı güvenlik açısından mutlaka temperli cam tercih edilmelidir; ayrıca sistemin su sızdırmazlığı ve rüzgar dayanımı dikkatle göz önünde bulundurulmalıdır."
      },
      models: {
        title: "Modeller ve Çözümler",
        text: "Kullanıcı ihtiyaçlarına göre katlanır, sürme ve tamamen sabit cam sistemleri olmak üzere farklı fonksiyonel seçenekler sunar. Bunlar arasında mekanın genişliğine en az etki eden ve temizliği en kolay olan katlanır cam balkonlar açık ara en çok tercih edilen modeldir."
      },
      whyUs: {
        title: "Neden Bizi Tercih Etmelisiniz?",
        text: "Yüksek standartlarda üretilmiş kaliteli temperli camlar ve esnemeyen sağlam alüminyum profillerle balkonunuzu çok daha güvenli ve şık bir yaşam alanına dönüştürüyoruz. Her projemizde uzun ömürlü kullanım için garantili malzeme ve temiz, hasarsız bir montaj hizmeti sunuyoruz."
      },
      freeInspection: {
        title: "Ücretsiz Keşif ve Montaj",
        text: "Balkonunuza veya terasınıza en uygun, hatasız ölçüyü almak ve mekanınıza en çok yakışacak sistemi belirlemek için ücretsiz keşif hizmetimizden hemen yararlanabilirsiniz. Ekibimiz yerinde ölçüm yaparak aynı gün içinde size detaylı fiyat teklifini iletir."
      }
    },
    features: ["4 mevsim kullanım", "Temperli cam güvenliği", "Su ve rüzgar geçirmez", "Katlanır sistem"],
    icon: "PanelTop",
    faq: [
      { question: "Cam balkon su geçirir mi?", answer: "Kaliteli malzeme ve doğru montaj ile yapılan cam balkon sistemleri su geçirmez." },
      { question: "Cam balkon güvenli midir?", answer: "Evet, temperli cam kullanıldığı için darbelere karşı dayanıklıdır." },
      { question: "Cam balkon kışın kullanılır mı?", answer: "Evet, cam balkon sistemleri kış aylarında da kullanılabilir ve iç mekana ek koruma sağlar." },
      { question: "Cam balkon fiyatları neye göre değişir?", answer: "Balkonun ölçüsüne, tercih edilen sistem tipine ve kullanılan malzemeye göre değişir." },
      { question: "Cam balkon montajı ne kadar sürer?", answer: "Ölçü ve üretim sürecinden sonra montaj genellikle aynı gün içinde tamamlanabilir." }
    ]
  },
  "sineklik": {
    slug: "sineklik",
    title: "Sineklik",
    shortTitle: "Sineklik",
    metaTitle: "Sineklik Sistemleri İstanbul | Her Pencereye Uygun Çözümler",
    metaDescription: "Her pencere ve kapıya uygun sineklik çözümleri. İstanbul Avrupa Yakası’nda ücretsiz keşif ve profesyonel sineklik montajı.",
    heroDescription: "Her pencere ve kapıya uygun sineklik çözümleri ile konforlu ve sağlıklı yaşam alanları oluşturun.",
    mainContent: {
      intro: "Sineklik sistemleri, yazın pencere ve kapıları açık bırakırken böcek ve sineklere karşı koruma sağlayan pratik çözümlerdir. Doğru sineklik seçimi ile hem konfor hem sağlık korunur.",
      advantages: {
        title: "Avantajları Nelerdir?",
        text: "Böcek, sinek ve haşerelere karşı kimyasal kullanmadan %100 doğal ve etkin bir koruma kalkanı sağlar. Evdeki taze hava sirkülasyonunu kesinlikle engellemez ve pencerelerin özgürce kullanılmasına olanak tanır. Özel mekanizması sayesinde kolay açılıp kapanır; uzun ömürlü fiberglass ağ yapısı ise yırtılmalara ve güneşin yıpratıcı etkilerine karşı maksimum dayanıklılık gösterir."
      },
      usageAreas: {
        title: "Kullanım Alanları",
        text: "Konutlarda bulunan tüm standart pencere ve kapı tiplerine sorunsuz bir şekilde uygulanabilir. Sadece apartman daireleri değil; yazlıklar, bahçeli evler, ofisler, depolar ve çeşitli ticari alanlarda yaz aylarının vazgeçilmez bir ihtiyacı olarak kullanılır."
      },
      selectionTips: {
        title: "Seçim Yaparken Nelere Dikkat Edilmeli?",
        text: "Mevcut doğramanızın şekline ve pencere/kapı tipine tam uyum sağlayacak en pratik sineklik modeli seçilmelidir. Dar alanlar için sürgülü veya akordeon katlanır modeller, sık kullanılmayan pencereler için ise sabit modeller kullanım alışkanlığına göre doğru değerlendirilerek tercih edilmelidir."
      },
      models: {
        title: "Modeller ve Çözümler",
        text: "Müşterilerimizin farklı ihtiyaçlarına cevap verebilmek adına yana kayar sürgülü sineklik, oldukça pratik olan piliseli (akordeon katlanır) sineklik, standart kullanımlar için menteşeli/sabit sineklik ve yukarıdan aşağı inen rulo sineklik modellerimiz mevcuttur. Hangi modelin alanınıza uyacağına keşif ekibimizle karar verebilirsiniz."
      },
      whyUs: {
        title: "Neden Bizi Tercih Etmelisiniz?",
        text: "Zamanla sarkma yapmayan dayanıklı alüminyum çerçeveler ve güneşte erimeyen birinci sınıf fiberglass ağlar kullanarak üretim yapıyoruz. Bu sayede yıllarca hiç yıpranmadan ve işlevini kaybetmeden kullanabileceğiniz yüksek standartlı sineklik sistemlerini kullanımınıza sunuyoruz."
      },
      freeInspection: {
        title: "Ücretsiz Keşif ve Montaj",
        text: "Kapı ve pencerelerinizin yapısına milimetrik olarak uygun ölçülerin alınması için ücretsiz keşif ekibimiz kısa sürede adresinize gelir. Kullanım detaylarınızı dinleyerek size en doğru modeli, en dayanıklı çözümü ve en uygun fiyatı sunar."
      }
    },
    features: ["Her pencereye uyum", "Kolay kullanım", "Dayanıklı fiberglass ağ", "Hava sirkülasyonu engellenmez"],
    icon: "Grid",
    faq: [
      { question: "Sineklik türleri nelerdir?", answer: "Sürgülü, piliseli, sabit ve rulo sineklik modelleri mevcuttur. Her pencere tipine uygun model bulunmaktadır." },
      { question: "Sinekliğin ömrü ne kadardır?", answer: "Kaliteli fiberglass ağ kullanıldığında sineklikler uzun yıllar dayanıklılığını korur." },
      { question: "Sineklik nasıl temizlenir?", answer: "Hafif nemli bez ile kolayca temizlenebilir, özel bakım gerektirmez." },
      { question: "Her pencereye sineklik takılabilir mi?", answer: "Evet, ölçüye göre üretildiğinden her türlü pencere ve kapıya uygulanabilir." },
      { question: "Sineklik montajı ne kadar sürer?", answer: "Çoğu uygulama birkaç saat içinde tamamlanır." }
    ]
  },
  "kesif-montaj": {
    slug: "kesif-montaj",
    title: "Keşif & Montaj",
    shortTitle: "Keşif & Montaj",
    metaTitle: "Ücretsiz Keşif ve Profesyonel Montaj İstanbul | PVC Pencere",
    metaDescription: "Ücretsiz keşif ve profesyonel montaj hizmeti. İstanbul Avrupa Yakası’nda anahtar teslim PVC doğrama çözümleri.",
    heroDescription: "Ücretsiz keşiften profesyonel montaja, anahtar teslim hizmet anlayışıyla İstanbul Avrupa Yakası’nda yanınızdayız.",
    mainContent: {
      intro: "Keşif ve montaj süreci, doğru PVC sistemi seçimi ve kusursuz uygulama için kritik öneme sahiptir. Avrupa PVC olarak keşif aşamasından montaj tamamlanana kadar tüm süreci profesyonel ekibimizle yönetiyoruz.",
      advantages: {
        title: "Avantajları Nelerdir?",
        text: "Ücretsiz keşif hizmetimiz sayesinde hiçbir bedel ödemeden eviniz için en doğru ölçü ve ürün tipinin belirlenmesi sağlanır. Tamamen profesyonel olan ekibimiz, işi belirlenen sürede teslim ederek hızlı, sessiz ve arkasında kirlilik bırakmayan temiz bir montaj gerçekleştirir. Sunulan anahtar teslim hizmet konseptimiz ile ölçümden montaja kadar tüm zorlu süreç tek elden, hatasız ve sorunsuz olarak yönetilir."
      },
      usageAreas: {
        title: "Kapsam Alanı",
        text: "Geniş yelpazeli hizmet ağımız; konut ve ticari alanlar için tüm PVC pencere, yüksek güvenlikli PVC kapı, modern alüminyum doğrama işlerini kapsamaktadır. Bununla birlikte şık cam balkon uygulamaları ve işlevsel sineklik sistemleri dahil tüm ürünlerimizin montaj ve servis işlemleri de bu kapsamda değerlendirilmektedir."
      },
      selectionTips: {
        title: "Keşif Öncesi Dikkat Edilmesi Gerekenler",
        text: "Müşterilerimizin keşif randevusu öncesinde pencere veya kapı açıklıklarının yaklaşık ölçülerini ve ne tarz bir sistem istediklerini kabaca belirlemeleri, projelendirme sürecini büyük ölçüde hızlandırır. Ekibimiz geldiğinde mevcut beklentilerinizi net bir şekilde aktarmanız, size en uzun ömürlü çözümü sunmamız için yeterli olacaktır."
      },
      models: {
        title: "Süreç Nasıl İşliyor?",
        text: "İşleyişimiz oldukça şeffaf ve belirli bir kalite standardına dayalıdır. Süreç; müşterimizin talebiyle başlayan Ücretsiz Keşif → Detaylı milimetrik Ölçüm → Bütçeye uygun Teklif → İmalat/Üretim → Hassas Montaj → Ve son olarak Müşteri Onaylı Kontrol adımlarından oluşan çok sistematik bir dizilimde ilerlemektedir."
      },
      whyUs: {
        title: "Neden Bizi Tercih Etmelisiniz?",
        text: "İşini büyük bir özen ve ustalıkla yapan, yılların deneyimine sahip sertifikalı montaj ekiplerimiz sayesinde fark yaratıyoruz. Montaj esnasında evinize, duvarlarınıza veya iş yerinize en ufak bir zarar vermeden, mevcut eşyalarınızı koruyarak son derece temiz ve saygılı bir kurulum gerçekleştiriyoruz."
      },
      freeInspection: {
        title: "Hemen Keşif İsteyin",
        text: "Evinizi veya iş yerinizi yenilemek için adım atmayı beklemeyin. İletişim kanallarımız üzerinden kolayca randevu alarak ücretsiz keşif hizmetimizden anında faydalanabilir, mekanınızın değerini artıracak çözümlerimizle hemen tanışabilirsiniz."
      }
    },
    features: ["Ücretsiz keşif", "Profesyonel ekip", "Aynı gün montaj", "İşçilik garantisi"],
    icon: "Wrench",
    faq: [
      { question: "Keşif hizmeti ücretli mi?", answer: "Hayır, tüm keşif hizmetlerimiz tamamen ücretsizdir." },
      { question: "Keşiften montaja kadar ne kadar sürer?", answer: "Ürüne ve ölçüye göre değişmekle birlikte genellikle birkaç iş günü içinde montaj gerçekleştirilir." },
      { question: "Montaj ekibi deneyimli mi?", answer: "Evet, tüm montaj işlemleri deneyimli ve sertifikalı ekibimiz tarafından gerçekleştirilir." },
      { question: "Montaj sonrası garanti var mı?", answer: "Evet, tüm uygulamalarımızda işçilik garantisi sunulmaktadır." },
      { question: "Eski pencereler sökülüp temizleniyor mu?", answer: "Evet, eski sistemler sökülerek alan temizlenir ve yeni montaj gerçekleştirilir." }
    ]
  }
};
