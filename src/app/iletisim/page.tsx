"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { COMPANY_INFO, CONTACT_INFO, SERVICES } from "@/lib/constants";
import { ChevronRight, MapPin, Phone, Clock, Send, MessageCircle, ChevronDown, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/CTASection";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<{name?: string, phone?: string}>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    const newErrors: {name?: string, phone?: string} = {};
    if (formData.name.trim().length < 2) {
      newErrors.name = "Ad Soyad en az 2 karakter olmalıdır.";
    }
    if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = "Geçerli bir telefon numarası giriniz.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success state
    setErrors({});
    setIsSuccess(true);
    console.log("Form submitted:", formData);
    
    // Reset after some time (optional, but requested just to show success)
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const whatsappLink = CONTACT_INFO.find(c => c.type === 'whatsapp')?.href || '#';

  return (
    <main className="bg-paper-2 min-h-screen">
      {/* HERO BANNER */}
      <section className="route-intro">

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={false} animate="visible" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-inverse mb-4">
              İletişim
            </h1>
            <p className="text-xl text-inverse-muted max-w-2xl mx-auto mb-6">
              Ücretsiz keşif ve fiyat teklifi için bizimle iletişime geçin.
            </p>
            <nav className="text-inverse-muted text-sm flex items-center justify-center gap-2">
              <Link href="/" className="hover:text-inverse transition-colors">Ana Sayfa</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-inverse font-medium">İletişim</span>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* ANA İÇERİK */}
      <section className="contact-content py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* SOL KOLON - Kartlar ve Harita */}
            <motion.div 
              variants={staggerContainer} initial={false}
              animate="visible"
              className="space-y-6"
            >
              {/* Kart 1: Adres */}
              <motion.div variants={fadeInUp} className="bg-plate p-6 transition-shadow border-l-4 border-rule border-y border-r border-y-slate-100 border-r-slate-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink mb-1">Adres</h3>
                    <p className="text-body-muted mb-3">{COMPANY_INFO.address}</p>
                    <a href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.address)}`} target="_blank" rel="noopener noreferrer" className="text-signal-deep font-medium hover:underline inline-flex items-center gap-1 text-sm">
                      Haritada Göster <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Kart 2: Telefon */}
              <motion.div variants={fadeInUp} className="bg-plate p-6 transition-shadow border-l-4 border-rule border-y border-r border-y-slate-100 border-r-slate-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink mb-1">Telefon</h3>
                    <p className="text-body-muted font-medium mb-3">{COMPANY_INFO.phoneFormatted}</p>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-signal-deep font-medium hover:underline inline-flex items-center gap-1 text-sm">
                      Hemen Ara <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>



              {/* Kart 4: Çalışma Saatleri */}
              <motion.div variants={fadeInUp} className="bg-plate p-6 transition-shadow border-l-4 border-rule border-y border-r border-y-slate-100 border-r-slate-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink mb-1">Çalışma Saatleri</h3>
                    <p className="text-body-muted">Pazartesi ile cumartesi {COMPANY_INFO.workingHours.mondayThroughSaturday}</p>
                    <p className="text-body-muted text-sm mt-1">Pazar {COMPANY_INFO.workingHours.sunday}</p>
                  </div>
                </div>
              </motion.div>

              {/* Harita */}
              <motion.div variants={fadeInUp} className="mt-8">
                <div className="w-full h-[400px] overflow-hidden border border-rule bg-paper-2">
                  <iframe 
                    title="Hizmet konumu haritası"
                    tabIndex={-1}
                    src={COMPANY_INFO.mapEmbedUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <div className="mt-3 text-sm text-body-muted text-center">
                  <MapPin className="w-4 h-4 inline-block mr-1" />
                  {COMPANY_INFO.address}
                </div>
              </motion.div>

            </motion.div>

            {/* SAĞ KOLON - Form */}
            <motion.div initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-plate p-8 md:p-10 border border-rule sticky top-24">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-ink mb-2">Bize Yazın</h2>
                  <p className="text-body-muted">En kısa sürede size dönüş yapıyoruz.</p>
                </div>

                {isSuccess ? (
                  <div className="bg-signal-soft border border-rule text-signal-deep p-6 flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-signal-deep shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold mb-1">Mesajınız alındı!</h4>
                      <p>İlginiz için teşekkür ederiz. Uzman ekibimiz talebinizi değerlendirip en kısa sürede sizi arayacaktır.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1">Ad Soyad <span className="text-danger">*</span></label>
                      <Input id="contact-name" 
                        placeholder="Örn: Ahmet Yılmaz" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className={errors.name ? "border-rule focus-visible:ring-signal-deep" : ""}
                      />
                      {errors.name && <p className="text-danger text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-ink mb-1">Telefon <span className="text-danger">*</span></label>
                      <Input id="contact-phone" 
                        placeholder="Örn: 0555 123 45 67" 
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className={errors.phone ? "border-rule focus-visible:ring-signal-deep" : ""}
                      />
                      {errors.phone && <p className="text-danger text-sm mt-1">{errors.phone}</p>}
                    </div>



                    <div>
                      <label htmlFor="contact-service" className="block text-sm font-medium text-ink mb-1">Hizmet Seçin</label>
                      <div className="relative">
                        <select id="contact-service"
                          className="flex h-10 w-full items-center justify-between border border-rule bg-plate px-3 py-2 text-sm placeholder:text-body-muted focus:outline-none focus:ring-2 focus:ring-signal-deep focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
                          value={formData.service}
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                        >
                          <option value="" disabled>Hizmet Seçin…</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>{s.title}</option>
                          ))}
                          <option value="Diger">Diğer</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-ink mb-1">Mesajınız</label>
                      <Textarea id="contact-message" 
                        placeholder="Nasıl yardımcı olabiliriz?" 
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>

                    <Button type="submit" className="w-full h-12 bg-signal hover:bg-signal text-inverse font-bold text-lg flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" /> Formu Gönder
                    </Button>
                  </form>
                )}

                <div className="mt-8 pt-8 border-t border-rule">
                  <p className="text-sm text-body-muted text-center mb-4">Hızlı yanıt için WhatsApp&apos;tan da yazabilirsiniz</p>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full h-12 bg-signal hover:bg-signal text-inverse font-bold transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp&apos;tan Yazın
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SAYFA ALTI CTA */}
      <CTASection />
    </main>
  );
}
