import Image from "next/image";
import { Check, MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO, CONTACT_INFO, SERVICES } from "@/lib/constants";

const phoneLink = CONTACT_INFO.find((contact) => contact.type === "phone")!.href;
const whatsappLink = CONTACT_INFO.find((contact) => contact.type === "whatsapp")!.href;
const promises = ["Ücretsiz Keşif", "Aynı Gün Montaj", "10+ Yıl Deneyim", "Garantili Hizmet"];

export function HeroSection() {
  return (
    <section className="opening-band" aria-labelledby="opening-title">
      <div className="opening container">
        <div className="opening-copy">
          <h1 id="opening-title">İstanbul’da PVC Pencere &amp; Doğrama</h1>
          <p>Avrupa Yakası’nda ücretsiz keşif, profesyonel montaj ve anahtar teslim hizmet.</p>
          <div className="action-row">
            <a href={phoneLink} className="action-primary opening-call"><Phone size={17} aria-hidden="true" /> Hemen Ara</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="opening-message">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp’tan Yaz
            </a>
          </div>
          <ul className="opening-promises">
            {promises.map((label) => <li key={label}><Check size={16} aria-hidden="true" />{label}</li>)}
          </ul>
        </div>
        <div className="quote-panel">
          <h2 id="quote-title">Hızlı Teklif Al</h2>
          <form className="quote-form" aria-labelledby="quote-title">
            <label>Adınız Soyadınız<input type="text" autoComplete="name" placeholder="Örn. Ahmet Yılmaz" /></label>
            <label>Telefon Numaranız<input type="tel" autoComplete="tel" placeholder="Örn. 05xx xxx xx xx" /></label>
            <label>Hizmet Seçiniz
              <select defaultValue="">
                <option value="">Hizmet Seçiniz</option>
                {SERVICES.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
              </select>
            </label>
            <button type="button" className="action-primary">Ücretsiz Teklif İste</button>
          </form>
          <p>Veya hemen arayın <a href={phoneLink} className="action-link">{COMPANY_INFO.phoneFormatted}</a></p>
        </div>
      </div>
    </section>
  );
}

export function WindowDetail() {
  return (
    <figure className="opening-image">
      <Image
        src="/pencere-detay.png"
        alt="Tavandan zemine uzanan koyu profilli sürme kapı ve bahçe manzarası"
        fill
        unoptimized
        sizes="(max-width: 760px) 100vw, 30vw"
      />
      <figcaption>Doğrama detayı <span>Temsili görsel</span></figcaption>
    </figure>
  );
}
