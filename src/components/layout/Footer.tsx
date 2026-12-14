import Link from "next/link";
import { COMPANY_INFO, NAV_LINKS, SERVICES, CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer" aria-label="Site altbilgisi">
      <div className="footer-cta">
        <div className="container flex flex-wrap justify-between items-center gap-6 py-9">
          <div>
            <p className="font-bold text-lg">Ücretsiz Keşif &amp; Fiyat Teklifi Alın</p>
            <p className="text-inverse-muted">Uzmanlarımız en kısa sürede kapınızda.</p>
          </div>
          <div className="action-row">
            <a href={"tel:" + COMPANY_INFO.phone} className="action-link">{COMPANY_INFO.phoneFormatted}</a>
            <Link href="/iletisim" className="action-primary">Teklif Al</Link>
          </div>
        </div>
      </div>
      <div className="container py-12">
        <Link href="/" className="footer-mast">{COMPANY_INFO.name}</Link>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-inverse-muted">
          <div className="space-y-3">
            <p className="text-inverse font-semibold">{COMPANY_INFO.slogan}</p>
            <p>İstanbul’un güvenilir PVC pencere ve doğrama çözüm ortağı. {COMPANY_INFO.experience} yıllık deneyim ve {COMPANY_INFO.projectsCompleted} tamamlanan proje ile hizmetinizdeyiz.</p>
          </div>
          <div>
            <h3 className="mb-3 text-base">Hızlı Linkler</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-base">Hizmetlerimiz</h3>
            <ul className="space-y-2">
              {SERVICES.map((service) => <li key={service.id}><Link href={service.href}>{service.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-base">İletişim</h3>
            <ul className="space-y-2">
              <li><a href={CONTACT_INFO.find((contact) => contact.type === "address")!.href} target="_blank" rel="noreferrer">{COMPANY_INFO.address}</a></li>
              <li><a href={"tel:" + COMPANY_INFO.phone}>{COMPANY_INFO.phoneFormatted}</a></li>
              <li>Pazartesi ile cumartesi {COMPANY_INFO.workingHours.mondayThroughSaturday}</li>
              <li>Pazar {COMPANY_INFO.workingHours.sunday}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ink-soft mt-12 pt-6 flex flex-wrap justify-between gap-4 text-sm text-inverse-muted">
          <p>© {currentYear} {COMPANY_INFO.name}. Tüm hakları saklıdır.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link>
            <Link href="/kullanim-kosullari">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
