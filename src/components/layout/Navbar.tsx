"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, PanelsTopLeft } from "lucide-react";
import { useRef } from "react";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const servicesMenu = useRef<HTMLDetailsElement>(null);
  const mobileServicesMenu = useRef<HTMLDetailsElement>(null);

  function closeMenus() {
    for (const menu of [mobileMenu, servicesMenu, mobileServicesMenu]) {
      if (menu.current) menu.current.open = false;
    }
  }

  function navigation(mobile: boolean) {
    return NAV_LINKS.map((link) =>
      "children" in link ? (
        <details className="site-services-menu" ref={mobile ? mobileServicesMenu : servicesMenu} key={link.href}>
          <summary className={pathname.startsWith(link.href) ? "site-nav-active" : undefined}>
            {link.label}<ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="site-services-panel">
            <Link href={link.href} onClick={closeMenus}>Tüm Hizmetleri Görüntüle</Link>
            {link.children.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMenus}>{item.label}</Link>
            ))}
          </div>
        </details>
      ) : (
        <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={closeMenus}>
          {link.label}
        </Link>
      ),
    );
  }

  return (
    <header className="site-masthead" onKeyDown={(event) => {
      if (event.key === "Escape") {
        const openMenu = [mobileServicesMenu, mobileMenu, servicesMenu].find((menu) => menu.current?.open);
        if (openMenu?.current) {
          openMenu.current.open = false;
          openMenu.current.querySelector("summary")?.focus();
        }
      }
    }}>
      <div className="masthead-strip">
        <div className="container masthead-strip-inner">
          <span>Ücretsiz keşif ve fiyat teklifi</span>
          <a href={"tel:" + COMPANY_INFO.phone}>{COMPANY_INFO.phoneFormatted}</a>
        </div>
      </div>
      <div className="container masthead-row">
        <Link href="/" className="site-wordmark" aria-label={COMPANY_INFO.name + " Ana Sayfa"} onClick={closeMenus}>
          <PanelsTopLeft size={25} strokeWidth={1.7} aria-hidden="true" />
          {COMPANY_INFO.name}
        </Link>
        <nav className="site-nav" aria-label="Ana menü">{navigation(false)}</nav>
        <a className="masthead-phone" href={"tel:" + COMPANY_INFO.phone} aria-label={"Ücretsiz keşif ve fiyat teklifi için ara " + COMPANY_INFO.phoneFormatted}>
          <Phone size={16} aria-hidden="true" /><span>{COMPANY_INFO.phoneFormatted}</span>
        </a>
        <details className="site-mobile-menu" ref={mobileMenu}>
          <summary aria-label="Menü"><Menu size={24} aria-hidden="true" /></summary>
          <nav aria-label="Mobil menü">
            {navigation(true)}
            <Link href="/iletisim" onClick={closeMenus}>Ücretsiz Teklif Al</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
