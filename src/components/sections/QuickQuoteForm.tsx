"use client";

import { type FormEvent, useRef } from "react";
import { SERVICES } from "@/lib/constants";

const trackingTimeoutMs = 750;

export function QuickQuoteForm({ whatsappLink }: { whatsappLink: string }) {
  const redirectTimer = useRef<number | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (redirectTimer.current !== null) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const phone = String(fields.get("phone") ?? "").trim();
    const service = SERVICES.find((item) => item.id === fields.get("service"));
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement;

    if (!/^\+?\d{10,15}$/.test(phone.replace(/[\s().-]/g, ""))) {
      phoneInput.setCustomValidity("Geçerli bir telefon numarası giriniz.");
      phoneInput.reportValidity();
      return;
    }
    if (!service) return;

    const destination = new URL(whatsappLink);
    destination.searchParams.set("text", [
      "Merhaba, ücretsiz teklif almak istiyorum.",
      `Ad Soyad: ${name}`,
      `Telefon: ${phone}`,
      `Hizmet: ${service.title}`,
    ].join("\n"));
    const openWhatsApp = () => {
      if (redirectTimer.current !== timer) return;
      window.clearTimeout(timer);
      redirectTimer.current = null;
      window.location.assign(destination.toString());
    };

    const timer = window.setTimeout(openWhatsApp, trackingTimeoutMs);
    redirectTimer.current = timer;
    const tagWindow = window as Window & { dataLayer?: unknown[] };
    (tagWindow.dataLayer ??= []).push({
      event: "whatsapp_quote_submit",
      eventCallback: openWhatsApp,
      eventTimeout: trackingTimeoutMs,
    });
  }

  return (
    <form className="quote-form" aria-labelledby="quote-title" method="post" onSubmit={handleSubmit}>
      <label>
        Adınız Soyadınız
        <input type="text" name="name" autoComplete="name" placeholder="Örn. Ahmet Yılmaz" pattern={String.raw`\s*\S.*`} required />
      </label>
      <label>
        Telefon Numaranız
        <input type="tel" name="phone" autoComplete="tel" placeholder="Örn. 05xx xxx xx xx" required
          onInput={(event) => event.currentTarget.setCustomValidity("")} />
      </label>
      <label>
        Hizmet Seçiniz
        <select name="service" defaultValue="" required>
          <option value="">Hizmet Seçiniz</option>
          {SERVICES.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
        </select>
      </label>
      <button type="submit" className="action-primary">Ücretsiz Teklif İste</button>
    </form>
  );
}
