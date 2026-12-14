"use client";

import { motion } from "framer-motion";
import { DistrictData } from "@/lib/districts-data";
import { COMPANY_INFO, CONTACT_INFO, SERVICES } from "@/lib/constants";
import { servicesData } from "@/lib/services-data";
import * as Icons from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function DistrictClient({ district }: { district: DistrictData }) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const phoneLink = CONTACT_INFO.find(c => c.type === 'phone')?.href || '#';
  const whatsappLink = CONTACT_INFO.find(c => c.type === 'whatsapp')?.href || '#';

  // JSON-LD for FAQ
  const faqs = [
    {
      question: `${district.name} bölgesine keşfe geliyor musunuz?`,
      answer: `Evet, ${district.name} ve diğer hizmet bölgelerimizde ücretsiz keşif hizmeti sunuyoruz.`
    },
    {
      question: `${district.name}'de aynı gün montaj yapılıyor mu?`,
      answer: `Evet, uygun durumlarda aynı gün montaj gerçekleştirebiliyoruz.`
    },
    {
      question: `${district.name} için fiyat teklifi nasıl alabilirim?`,
      answer: `Telefon veya WhatsApp üzerinden bize ulaşabilir, ücretsiz keşif randevusu oluşturabilirsiniz.`
    },
    {
      question: `Hangi PVC marka ve sistemleri kullanıyorsunuz?`,
      answer: `Sektörün önde gelen kaliteli profil ve cam sistemlerini kullanıyoruz.`
    },
    {
      question: `Montaj sonrası garanti veriyor musunuz?`,
      answer: `Evet, tüm uygulamalarımızda işçilik garantisi sunulmaktadır.`
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <main className="bg-paper-2 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* BÖLÜM 1: HERO */}
      <section className="route-intro">

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={false} animate="visible" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-inverse mb-6">
              {district.name} PVC Pencere ve Doğrama Hizmeti
            </h1>
            <p className="text-xl text-inverse-muted max-w-2xl mx-auto mb-8">
              {district.name} bölgesinde ücretsiz keşif ve profesyonel montaj hizmetindeyiz.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a href={phoneLink} className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-signal text-inverse font-bold hover:bg-signal transition-colors">
                <Icons.PhoneCall className="w-5 h-5" /> Hemen Ara
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-signal text-inverse font-bold hover:bg-signal transition-colors">
                <Icons.MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
            </div>
            <nav className="text-inverse-muted text-sm flex items-center justify-center gap-2">
              <Link href="/" className="hover:text-inverse transition-colors">Ana Sayfa</Link>
              <Icons.ChevronRight className="w-4 h-4" />
              <span className="text-inverse font-medium">{district.name}</span>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* BÖLÜM 2: TANITIM METNİ */}
      <section className="py-16 md:py-20 bg-plate">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold text-ink mb-6">{district.name} Bölgesinde PVC Pencere Hizmeti</h2>
              <p className="text-lg text-body-muted leading-relaxed">
                {district.name} ve çevresinde kaliteli PVC pencere, alüminyum doğrama, cam balkon ve sineklik sistemleri için doğru adrestesiniz. {COMPANY_INFO.name} olarak {district.name} bölgesine özel ücretsiz keşif hizmeti sunuyoruz.
              </p>
              <p className="text-lg text-body-muted leading-relaxed mb-8">
                Uzman ekibimiz {district.name} genelinde hızlı randevu ve aynı gün montaj imkânı sağlamaktadır. Kaliteli malzeme ve işçilik garantisi ile uzun ömürlü çözümler sunuyoruz.
              </p>

              <h3 className="text-2xl font-bold text-ink mt-8 mb-4">{district.name}&apos;de Sunduğumuz Hizmetler</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.values(servicesData).map((service, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-paper-2 p-4 border border-rule">
                    <div className="w-6 h-6 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                      <Icons.Check className="w-4 h-4" />
                    </div>
                    <span className="text-ink font-medium">{service.shortTitle}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-ink text-inverse p-8 sticky top-24 relative overflow-hidden">

                <h3 className="text-2xl font-bold mb-6 relative z-10">{district.name} İçin Ücretsiz Keşif</h3>
                
                <div className="space-y-4 relative z-10 mb-8">
                  <a href={phoneLink} className="flex items-center justify-center gap-2 w-full py-4 bg-plate text-ink font-bold hover:bg-paper-2 transition-colors">
                    <Icons.PhoneCall className="w-5 h-5 text-signal-deep" />
                    Hemen Ara
                  </a>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-4 bg-signal text-inverse font-bold hover:bg-signal transition-colors">
                    <Icons.MessageCircle className="w-5 h-5" />
                    WhatsApp&apos;tan Yaz
                  </a>
                </div>

                <div className="relative z-10 border-t border-rule pt-6">
                  <div className="text-sm text-body-muted font-medium mb-2">Çalışma Saatleri</div>
                  <div className="text-body-muted">Pazartesi ile cumartesi {COMPANY_INFO.workingHours.mondayThroughSaturday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: HİZMETLER GRID */}
      <section className="py-16 md:py-20 bg-paper-2">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">{district.name} Bölgesinde Hizmetlerimiz</h2>
            <p className="text-body-muted text-lg">Yaşam alanlarınız için profesyonel çözümler.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const IconComponent = (Icons as any)[service.icon] || Icons.Wrench;
              
              return (
                <motion.div
                  key={service.id} initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-plate p-8 transition-colors duration-300 border border-rule overflow-hidden"
                >
                  <div className="absolute top-4 right-6 text-6xl font-black text-body-muted group-hover:text-body-muted transition-colors z-0 select-none">
                    {(index + 1).toString().padStart(2, '0')}
                  </div>
                  
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-signal transition-colors" />

                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-signal-soft text-signal-deep flex items-center justify-center mb-6 group-hover:bg-signal group-hover:text-inverse transition-colors duration-300">
                      <IconComponent strokeWidth={1.5} size={28} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-ink mb-3">{service.title}</h3>
                    <p className="text-body-muted mb-6 line-clamp-3">
                      {service.description}
                    </p>
                    
                    <Link href={service.href} className="inline-flex items-center text-signal-deep font-semibold group-hover:text-signal-deep transition-colors">
                      Detayları İncele 
                      <Icons.ArrowRight className="ml-2 w-4 h-4 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BÖLÜM 4: NEDEN BİZ */}
      <WhyUsSection />

      {/* BÖLÜM 5: SSS */}
      <section className="py-16 md:py-20 bg-plate">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ink mb-4">{district.name} Sık Sorulan Sorular</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-ink font-medium hover:text-signal-deep text-lg">{item.question}</AccordionTrigger>
                <AccordionContent className="text-body-muted leading-relaxed text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* BÖLÜM 6: CTA */}
      <CTASection />

    </main>
  );
}
