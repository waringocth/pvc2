import { notFound } from "next/navigation";
import { servicesData } from "@/lib/services-data";
import { CONTACT_INFO, COMPANY_INFO } from "@/lib/constants";
import * as Icons from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = servicesData[params.slug];
  
  if (!service) {
    return {
      title: "Hizmet Bulunamadı",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default function ServiceDetail({ params }: Props) {
  const service = servicesData[params.slug];

  if (!service) {
    notFound();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[service.icon] || Icons.Wrench;
  const phoneLink = CONTACT_INFO.find(c => c.type === 'phone')?.href || '#';
  const whatsappLink = CONTACT_INFO.find(c => c.type === 'whatsapp')?.href || '#';

  // Structured Data for FAQ
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faq.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="detail-sheet py-12 md:py-20 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Sol Ana Kolon */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Hero Blok */}
              <div className="bg-plate p-8 md:p-10 border border-rule">
                <nav className="text-sm text-body-muted mb-8 flex items-center gap-2 flex-wrap">
                  <Link href="/" className="hover:text-signal-deep transition-colors">Ana Sayfa</Link>
                  <Icons.ChevronRight className="w-4 h-4" />
                  <Link href="/hizmetlerimiz" className="hover:text-signal-deep transition-colors">Hizmetlerimiz</Link>
                  <Icons.ChevronRight className="w-4 h-4" />
                  <span className="text-ink font-medium">{service.title}</span>
                </nav>

                <div className="w-20 h-20 bg-signal-soft text-signal-deep flex items-center justify-center mb-6">
                  <IconComponent size={40} strokeWidth={1.5} />
                </div>
                
                <h1 className="text-3xl md:text-5xl font-bold text-ink mb-6">{service.title}</h1>
                <p className="text-lg md:text-xl text-body-muted leading-relaxed mb-8">{service.heroDescription}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-paper-2 p-4 border border-rule">
                      <div className="w-6 h-6 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                        <Icons.Check className="w-4 h-4" />
                      </div>
                      <span className="text-ink font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* İçerik Bölümleri */}
              <div className="bg-plate p-8 md:p-10 border border-rule space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-ink mb-3">Genel Bakış</h2>
                  <p className="text-body-muted leading-relaxed">{service.mainContent.intro}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-ink mb-3">{service.mainContent.advantages.title}</h2>
                  <p className="text-body-muted leading-relaxed">{service.mainContent.advantages.text}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-ink mb-3">{service.mainContent.usageAreas.title}</h2>
                  <p className="text-body-muted leading-relaxed">{service.mainContent.usageAreas.text}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-ink mb-3">{service.mainContent.selectionTips.title}</h2>
                  <p className="text-body-muted leading-relaxed">{service.mainContent.selectionTips.text}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-ink mb-3">{service.mainContent.models.title}</h2>
                  <p className="text-body-muted leading-relaxed">{service.mainContent.models.text}</p>
                </div>

                {service.mainContent.whyUs && (
                  <div>
                    <h2 className="text-2xl font-bold text-ink mb-3">{service.mainContent.whyUs.title}</h2>
                    <p className="text-body-muted leading-relaxed">{service.mainContent.whyUs.text}</p>
                  </div>
                )}

                {service.mainContent.freeInspection && (
                  <div>
                    <h2 className="text-2xl font-bold text-ink mb-3">{service.mainContent.freeInspection.title}</h2>
                    <p className="text-body-muted leading-relaxed">{service.mainContent.freeInspection.text}</p>
                  </div>
                )}
              </div>


              {/* SSS Bölümü */}
              <div className="bg-plate p-8 md:p-10 border border-rule">
                <h2 className="text-2xl font-bold text-ink mb-6">{service.title} Sık Sorulan Sorular</h2>
                <Accordion type="single" collapsible className="w-full">
                  {service.faq.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left text-ink font-medium hover:text-signal-deep">{item.question}</AccordionTrigger>
                      <AccordionContent className="text-body-muted leading-relaxed">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

            </div>

            {/* Sağ Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                
                {/* CTA Box */}
                <div className="bg-ink text-inverse p-8 relative overflow-hidden">

                  <h3 className="text-2xl font-bold mb-4 relative z-10">Ücretsiz Keşif & Teklif Alın</h3>
                  <p className="text-body-muted mb-8 relative z-10">Projeniz için en uygun çözümü ve fiyatı öğrenmek için hemen bizimle iletişime geçin.</p>
                  
                  <div className="space-y-4 relative z-10">
                    <a href={phoneLink} className="flex items-center justify-center gap-2 w-full py-4 bg-plate text-ink font-bold hover:bg-paper-2 transition-colors">
                      <Icons.PhoneCall className="w-5 h-5 text-signal-deep" />
                      Hemen Ara
                    </a>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-4 bg-signal text-inverse font-bold hover:bg-signal transition-colors">
                      <Icons.MessageCircle className="w-5 h-5" />
                      WhatsApp&apos;tan Yaz
                    </a>
                  </div>
                </div>

                {/* Diğer Hizmetler */}
                <div className="bg-plate p-6 border border-rule">
                  <h3 className="text-lg font-bold text-ink mb-4">Diğer Hizmetlerimiz</h3>
                  <ul className="space-y-2">
                    {Object.values(servicesData).map((s) => (
                      <li key={s.slug}>
                        <Link 
                          href={`/hizmetlerimiz/${s.slug}`}
                          className={`flex items-center justify-between p-3  transition-colors ${s.slug === service.slug ? 'bg-signal-soft text-signal-deep font-semibold' : 'text-body-muted hover:bg-paper-2 hover:text-ink'}`}
                        >
                          {s.shortTitle}
                          {s.slug === service.slug && <Icons.ChevronRight className="w-4 h-4" />}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* İletişim Bilgileri */}
                <div className="bg-plate p-6 border border-rule">
                  <h3 className="text-lg font-bold text-ink mb-6">İletişim</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                        <Icons.MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-body-muted font-medium mb-1">Adres</div>
                        <div className="text-ink">{COMPANY_INFO.address}</div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                        <Icons.Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-body-muted font-medium mb-1">Telefon</div>
                        <div className="text-ink font-medium">{COMPANY_INFO.phoneFormatted}</div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-signal-soft text-signal-deep flex items-center justify-center shrink-0">
                        <Icons.Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-body-muted font-medium mb-1">Çalışma Saatleri</div>
                        <div className="text-ink">Pazartesi ile cumartesi {COMPANY_INFO.workingHours.mondayThroughSaturday}</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}
