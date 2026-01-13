import { siteConfig } from "@/config/site";

export function getWhatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    message
  )}`;
}
