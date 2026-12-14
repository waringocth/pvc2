"use client";

import { motion } from "framer-motion";
import { COMPANY_INFO } from "@/lib/constants";
import { 
  ChevronRight, 
  CheckCircle2, 
  Target, 
  Eye, 
  Diamond, 
  Search, 
  FileText, 
  Factory, 
  Wrench 
} from "lucide-react";
import Link from "next/link";
import { StatsBar } from "@/components/sections/StatsBar";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function AboutPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <main className="bg-paper-2 min-h-screen">
      {/* BÖLÜM 1: HERO BANNER */}
      <section className="route-intro">

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={false}
            animate="visible"
            variants={fadeInUp}
          >
            <span className="inline-block py-1 px-3 bg-signal text-inverse-muted text-sm font-semibold mb-6 border border-rule">
              HAKKIMIZDA
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-inverse mb-6">
              PVC Doğrama Sektöründe Güvenilir Çözüm Ortağınız
            </h1>
            <nav className="text-inverse-muted text-sm flex items-center justify-center gap-2">
              <Link href="/" className="hover:text-inverse transition-colors">Ana Sayfa</Link>
              <ChevronRight className="w-4 h-4" />

            </nav>
          </motion.div>
        </div>
      </section>

      {/* BÖLÜM 2: FİRMA HİKAYESİ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* SOL — Görsel kutu */}
            <motion.div initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-ink p-8 md:p-12 relative overflow-hidden">

                
                <div className="relative z-10 mb-12">
                  <h3 className="text-3xl md:text-4xl font-bold text-inverse mb-3">{COMPANY_INFO.name}</h3>
                  <p className="text-inverse-muted text-lg">
                    Kuruluştan bugüne İstanbul’un güvenilir PVC çözüm ortağı
                  </p>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <div className="bg-plate p-5 text-center ">
                    <div className="text-3xl font-black text-ink mb-1">500+</div>
                    <div className="text-sm font-medium text-body-muted">Proje</div>
                  </div>
                  <div className="bg-plate p-5 text-center ">
                    <div className="text-3xl font-black text-ink mb-1">10+</div>
                    <div className="text-sm font-medium text-body-muted">Yıl</div>
                  </div>
                  <div className="bg-plate p-5 text-center ">
                    <div className="text-3xl font-black text-ink mb-1">1000+</div>
                    <div className="text-sm font-medium text-body-muted">Müşteri</div>
                  </div>
                  <div className="bg-plate p-5 text-center ">
                    <div className="text-3xl font-black text-ink mb-1">6</div>
                    <div className="text-sm font-medium text-body-muted">Hizmet</div>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute -bottom-5 -right-5 bg-signal text-inverse font-bold py-3 px-6 flex items-center gap-2 transform -rotate-3 border-4 border-rule">
                  <CheckCircle2 className="w-5 h-5" />
                  Ücretsiz Keşif
                </div>
              </div>
            </motion.div>

            {/* SAĞ — Metin bloğu */}
            <motion.div initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">Biz Kimiz?</h2>
              <div className="space-y-6 text-lg text-body-muted leading-relaxed">
                <p>
                  İstanbul Avrupa Yakası’nda PVC doğrama, alüminyum pencere, sineklik, cam balkon ve aksesuar sistemlerinde profesyonel satış ve montaj hizmeti sunuyoruz. Kaliteli malzeme, titiz işçilik ve zamanında teslim anlayışımız ile müşterilerimize uzun ömürlü ve estetik çözümler sunmayı hedefliyoruz.
                </p>
                <p>
                  Her projede müşterimizin ihtiyacını önce dinliyor, ücretsiz keşif ile yerinde inceleme yapıyor ve en uygun çözümü sunuyoruz. Keşiften montaja kadar tüm süreci profesyonel ekibimizle yönetiyoruz.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: MİSYON / VİZYON / DEĞERLER */}
      <section className="py-16 md:py-20 bg-paper-2 border-y border-rule">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={staggerContainer} initial={false}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Misyon */}
            <motion.div variants={fadeInUp} className="bg-plate p-8 transition-shadow duration-300 border border-rule text-center group">
              <div className="w-16 h-16 bg-signal-soft text-signal-deep flex items-center justify-center mx-auto mb-6 group-hover:bg-signal group-hover:text-inverse transition-colors">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ink mb-4">Misyonumuz</h3>
              <p className="text-body-muted leading-relaxed">
                Müşterilerimize kaliteli, dayanıklı ve uzun ömürlü PVC çözümleri sunarak yaşam alanlarını daha konforlu hale getirmek.
              </p>
            </motion.div>

            {/* Vizyon */}
            <motion.div variants={fadeInUp} className="bg-plate p-8 transition-shadow duration-300 border border-rule text-center group">
              <div className="w-16 h-16 bg-signal-soft text-signal-deep flex items-center justify-center mx-auto mb-6 group-hover:bg-signal group-hover:text-inverse transition-colors">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ink mb-4">Vizyonumuz</h3>
              <p className="text-body-muted leading-relaxed">
                PVC ve doğrama sektöründe güvenilir, tercih edilen ve referans gösterilen firmalardan biri olmak.
              </p>
            </motion.div>

            {/* Değerler */}
            <motion.div variants={fadeInUp} className="bg-plate p-8 transition-shadow duration-300 border border-rule text-center group">
              <div className="w-16 h-16 bg-signal-soft text-signal-deep flex items-center justify-center mx-auto mb-6 group-hover:bg-signal group-hover:text-inverse transition-colors">
                <Diamond className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-ink mb-4">Değerlerimiz</h3>
              <p className="text-body-muted leading-relaxed">
                Kalite, güven, müşteri memnuniyeti ve zamanında teslim ilkelerimizden asla ödün vermemek.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* BÖLÜM 4: İSTATİSTİK SAYAÇLARI */}
      <div className="bg-plate pt-16">
        <StatsBar />
      </div>

      {/* BÖLÜM 5: ÇALIŞMA SÜRECİ */}
      <section className="py-16 md:py-20 bg-plate">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Nasıl Çalışıyoruz?</h2>
            <p className="text-lg text-body-muted max-w-2xl mx-auto">
              Sürecin her adımında şeffaf, hızlı ve profesyonel bir hizmet sunuyoruz.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer} initial={false}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8 relative"
          >
            {/* Desktop Timeline Line */}
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-paper-2 z-0"></div>

            {/* Adım 1 */}
            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-16 h-16 mx-auto bg-plate border-4 border-rule text-signal-deep flex items-center justify-center mb-6 ">
                <Search className="w-7 h-7" />
              </div>
              <div className="bg-paper-2 p-6 h-full border border-rule">
                <div className="text-signal-deep font-bold mb-2">01</div>
                <h3 className="text-xl font-bold text-ink mb-3">Ücretsiz Keşif</h3>
                <p className="text-body-muted text-sm leading-relaxed">
                  Sizi arayarak randevu oluşturuyoruz, uzmanımız yerinde inceleme yapıyor.
                </p>
              </div>
            </motion.div>

            {/* Adım 2 */}
            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-16 h-16 mx-auto bg-plate border-4 border-rule text-signal-deep flex items-center justify-center mb-6 ">
                <FileText className="w-7 h-7" />
              </div>
              <div className="bg-paper-2 p-6 h-full border border-rule">
                <div className="text-signal-deep font-bold mb-2">02</div>
                <h3 className="text-xl font-bold text-ink mb-3">Teklif & Planlama</h3>
                <p className="text-body-muted text-sm leading-relaxed">
                  Ölçüm sonrası size özel fiyat teklifi ve proje planı hazırlıyoruz.
                </p>
              </div>
            </motion.div>

            {/* Adım 3 */}
            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-16 h-16 mx-auto bg-plate border-4 border-rule text-signal-deep flex items-center justify-center mb-6 ">
                <Factory className="w-7 h-7" />
              </div>
              <div className="bg-paper-2 p-6 h-full border border-rule">
                <div className="text-signal-deep font-bold mb-2">03</div>
                <h3 className="text-xl font-bold text-ink mb-3">Üretim</h3>
                <p className="text-body-muted text-sm leading-relaxed">
                  Kaliteli malzemeler ile siparişiniz özenle üretiliyor.
                </p>
              </div>
            </motion.div>

            {/* Adım 4 */}
            <motion.div variants={fadeInUp} className="relative z-10 text-center">
              <div className="w-16 h-16 mx-auto bg-plate border-4 border-rule text-signal-deep flex items-center justify-center mb-6 ">
                <Wrench className="w-7 h-7" />
              </div>
              <div className="bg-paper-2 p-6 h-full border border-rule">
                <div className="text-signal-deep font-bold mb-2">04</div>
                <h3 className="text-xl font-bold text-ink mb-3">Profesyonel Montaj</h3>
                <p className="text-body-muted text-sm leading-relaxed">
                  Deneyimli ekibimiz hızlı ve temiz montajı tamamlıyor.
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* BÖLÜM 6: NEDEN BİZ */}
      <WhyUsSection />

      {/* BÖLÜM 7: CTA */}
      <CTASection />

    </main>
  );
}
