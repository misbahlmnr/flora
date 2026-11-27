import { site } from "../lib/site";

export function whatsappHref(message: string): string | null {
  if (!site.whatsappNumber) return null;

  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function productWhatsappMessage(title: string): string {
  return `Halo Flora, saya ingin bertanya tentang ${title}.`;
}
