import { COMPANY_INFO, CONTACT_INFO } from "@/lib/constants";

const phoneLink = CONTACT_INFO.find((contact) => contact.type === "phone")!.href;
const whatsappLink = CONTACT_INFO.find((contact) => contact.type === "whatsapp")!.href;

export function CTASection() {
  return (
    <section className="contact-band">
      <div className="container">
        <div>
          <h2>Ücretsiz Keşif ve Fiyat Teklifi Alın</h2>
          <p>Alanı yerinde inceleyerek size en uygun çözümü sunuyoruz. Hayalinizdeki projeyi hayata geçirmek için hemen bizimle iletişime geçin.</p>
        </div>
        <div>
          <address>
            <div>Adres {COMPANY_INFO.address}</div>
            <div>Telefon {COMPANY_INFO.phone}</div>
          </address>
          <div className="action-row">
            <a href={phoneLink} className="action-primary">Hemen Ara</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="action-link">WhatsApp’tan Yaz</a>
          </div>
        </div>
      </div>
    </section>
  );
}
