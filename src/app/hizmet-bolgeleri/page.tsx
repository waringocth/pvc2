"use client";

import { motion } from "framer-motion";
import { districtsData } from "@/lib/districts-data";
import { COMPANY_INFO } from "@/lib/constants";
import Link from "next/link";
import { MapPin, ChevronRight } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";

export default function RegionsPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  return (
    <main className="bg-paper-2 min-h-screen">
      {/* HERO BANNER */}
      <section className="route-intro">

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={false} animate="visible" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-inverse mb-6">
              Hizmet Bölgelerimiz
            </h1>
            <p className="text-xl text-inverse-muted max-w-2xl mx-auto mb-8">
              {COMPANY_INFO.name} olarak İstanbul Avrupa Yakası’ndaki hizmet bölgelerimize ücretsiz keşif ve profesyonel montaj hizmeti sunuyoruz.
            </p>
            <nav className="text-inverse-muted text-sm flex items-center justify-center gap-2">
              <Link href="/" className="hover:text-inverse transition-colors">Ana Sayfa</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-inverse font-medium">Hizmet Bölgelerimiz</span>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* BÖLGELER LİSTESİ */}
      <section className="py-16 md:py-24 bg-plate">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-ink mb-4">İstanbul Avrupa Yakası’nda Hizmetinizdeyiz</h2>
            <p className="text-lg text-body-muted">
              Aşağıdaki ilçelerden birini seçerek bölgenize özel hizmet detaylarımızı inceleyebilir, ücretsiz keşif randevusu oluşturabilirsiniz.
            </p>
          </div>

          <motion.div 
            variants={containerVariants} initial={false}
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {districtsData.map((district) => (
              <motion.div key={district.slug} variants={fadeInUp}>
                <Link 
                  href={`/${district.slug}`}
                  className="group flex items-center justify-between bg-paper-2 border border-rule p-5 hover:bg-signal hover:border-rule transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-plate text-signal-deep flex items-center justify-center shrink-0 group-hover:bg-signal group-hover:text-inverse transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-ink group-hover:text-inverse transition-colors text-lg">
                      {district.name}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-body-muted group-hover:text-inverse transition-colors " />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
