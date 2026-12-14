import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { WindowDetail } from "./HeroSection";

export function ServicesSection() {
  return (
    <section id="hizmetlerimiz" className="service-index container" aria-labelledby="index-title">
      <div>
        <h2 id="index-title">Hizmetlerimiz</h2>
        <p>Yaşam Alanlarınız İçin Profesyonel PVC Çözümleri</p>
        <WindowDetail />
      </div>
      <ul>
        {SERVICES.map((service) => (
          <li key={service.id}>
            <h3><Link href={service.href}>{service.title}</Link></h3>
            <p>{service.description}</p>
            <Link href={service.href} className="action-link" aria-label={service.title + " detaylarını incele"}>Detayları İncele</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
