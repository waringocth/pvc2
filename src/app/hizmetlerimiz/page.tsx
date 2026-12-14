import { servicesData } from "@/lib/services-data";
import { CTASection } from "@/components/sections/CTASection";
import * as Icons from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Hizmetlerimiz | İstanbul PVC Pencere ve Doğrama",
  description: "PVC pencere, kapı, alüminyum doğrama, cam balkon ve sineklik sistemleri. Ücretsiz keşif ve profesyonel montaj ile hizmetinizdeyiz.",
};

export default function ServicesPage() {
  return (
    <main className="bg-paper-2 min-h-screen">
      {/* Hero Banner */}
      <section className="route-intro">

        <div className="container mx-auto px-4 relative z-10 text-center">
          <nav className="text-inverse-muted text-sm mb-6 flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-inverse transition-colors">Ana Sayfa</Link>
            <Icons.ChevronRight className="w-4 h-4" />
            <span className="text-inverse font-medium">Hizmetlerimiz</span>
          </nav>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-inverse mb-6">Tüm Hizmetlerimiz</h1>
          <p className="text-xl text-inverse-muted max-w-2xl mx-auto">
            Yaşam alanlarınıza değer katan, güvenli, yalıtımlı ve estetik çözümlerimizle tanışın.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="service-directory py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.values(servicesData).map((service) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const IconComponent = (Icons as any)[service.icon] || Icons.Wrench;

              return (
                <article key={service.slug}>
                  
                  <div className="relative z-10 flex-1">
                    <div className="w-16 h-16 bg-signal-soft text-signal-deep flex items-center justify-center mb-8 group-hover:bg-signal group-hover:text-inverse transition-colors duration-300">
                      <IconComponent size={32} strokeWidth={1.5} />
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">{service.title}</h2>
                    <p className="text-body-muted mb-8 text-lg">{service.heroDescription}</p>

                    <ul className="space-y-3 mb-10">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-ink">
                          <Icons.CheckCircle2 className="w-5 h-5 text-signal-deep shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-auto pt-6 border-t border-rule">
                    <Link 
                      href={`/hizmetlerimiz/${service.slug}`}
                      className="inline-flex items-center justify-center w-full py-4 bg-paper-2 hover:bg-signal-soft text-signal-deep font-bold transition-colors group-hover:bg-signal group-hover:text-inverse"
                    >
                      Detayları İncele
                      <Icons.ArrowRight className="ml-2 w-5 h-5 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
