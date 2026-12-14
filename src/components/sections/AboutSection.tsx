"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY_INFO, CONTACT_INFO } from "@/lib/constants";
import { CheckCircle2, PhoneCall, MessageCircle } from "lucide-react";

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<'misyon' | 'vizyon' | 'degerler'>('misyon');

  const tabs = {
    misyon: {
      title: "Misyon",
      content: "Müşterilere kaliteli, dayanıklı ve uzun ömürlü PVC çözümleri sunarak yaşam alanlarını daha konforlu hale getirmek. Her projede en yüksek standartları hedefleyerek müşteri memnuniyetini odağımızda tutuyoruz."
    },
    vizyon: {
      title: "Vizyon",
      content: "PVC ve doğrama sektöründe güvenilir, yenilikçi, tercih edilen ve referans gösterilen lider firmalardan biri olmak. Teknolojik gelişmeleri takip ederek sürdürülebilir yaşam alanlarına katkı sağlamak."
    },
    degerler: {
      title: "Değerler",
      content: "Kalite, güven, müşteri memnuniyeti ve zamanında teslim ilkelerimizden asla ödün vermemek. İş ahlakı ve şeffaflık temelinde uzun vadeli müşteri ilişkileri inşa etmek."
    }
  };

  const phoneLink = CONTACT_INFO.find(c => c.type === 'phone')?.href || '#';
  const whatsappLink = CONTACT_INFO.find(c => c.type === 'whatsapp')?.href || '#';

  return (
    <section className="py-20 bg-plate" id="hakkimizda">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Sol - Görsel Alan */}
          <div className="relative">
            <div className="company-plate bg-ink p-8 flex flex-col justify-between relative overflow-hidden ">

              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-inverse mb-2">{COMPANY_INFO.name}</h3>
                <p className="text-inverse-muted text-lg">Güvenilir Çözüm Ortağınız</p>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-4 mt-auto">
                <div className="bg-ink-soft p-4 border border-rule">
                  <div className="text-3xl font-bold text-inverse mb-1">10+</div>
                  <div className="text-sm text-inverse-muted">Yıllık Deneyim</div>
                </div>
                <div className="bg-ink-soft p-4 border border-rule">
                  <div className="text-3xl font-bold text-inverse mb-1">1000+</div>
                  <div className="text-sm text-inverse-muted">Mutlu Müşteri</div>
                </div>
              </div>

              {/* Float Badge */}
              <div className="mt-4 bg-plate text-ink font-bold py-3 px-6 flex items-center gap-2 border border-rule transform -rotate-6">
                <CheckCircle2 className="text-signal-deep w-6 h-6" />
                Ücretsiz Keşif
              </div>
            </div>
          </div>

          {/* Sağ - Metin */}
          <div>

            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6">PVC Doğrama Sektöründe Güvenilir Çözüm Ortağınız</h2>
            
            <p className="text-body-muted text-lg leading-relaxed mb-8">
              {COMPANY_INFO.description} Yılların getirdiği tecrübe ve alanında uzman ekibimizle, evinizi veya iş yerinizi daha güvenli ve yalıtımlı hale getiriyoruz.
            </p>

            {/* Custom Tabs */}
            <div className="mb-10">
              <div className="flex space-x-2 border-b border-rule mb-6">
                {(Object.keys(tabs) as Array<keyof typeof tabs>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`pb-3 px-4 text-sm font-semibold transition-colors relative ${activeTab === key ? 'text-signal-deep' : 'text-body-muted hover:text-ink'}`}
                  >
                    {tabs[key as keyof typeof tabs].title}
                    {activeTab === key && (
                      <motion.div 
                        layoutId="activeTabIndicator"
                        className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-signal" 
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="min-h-[100px] relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab} initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="text-body-muted leading-relaxed"
                  >
                    {tabs[activeTab].content}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-signal hover:bg-signal text-inverse font-semibold transition-colors ">
                <MessageCircle className="w-5 h-5" />
                WhatsApp&apos;tan Yaz
              </a>
              <a href={phoneLink} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-plate hover:bg-paper-2 text-ink font-semibold border border-rule transition-colors ">
                <PhoneCall className="w-5 h-5 text-signal-deep" />
                {COMPANY_INFO.phoneFormatted}
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
