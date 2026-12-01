import { siteConfig } from "@/config/site";

export type WhatsAppInquiryType =
  | "freeVisit"
  | "membership"
  | "training"
  | "trainers"
  | "general"
  | "location"
  | "custom";

/**
 * Builds a direct WhatsApp click-to-chat URL with properly encoded message.
 * Adheres strictly to the pre-filled message specifications.
 */
export function getWhatsAppUrl(
  type: WhatsAppInquiryType = "general",
  customMessage?: string
): string {
  let message = "";

  switch (type) {
    case "freeVisit":
      message = siteConfig.messages.freeVisit;
      break;
    case "membership":
      message = customMessage || siteConfig.messages.membership;
      break;
    case "training":
      message = customMessage || siteConfig.messages.training;
      break;
    case "trainers":
      message = customMessage || siteConfig.messages.trainers;
      break;
    case "location":
      message = siteConfig.messages.location;
      break;
    case "custom":
      message = customMessage || siteConfig.messages.general;
      break;
    case "general":
    default:
      message = customMessage || siteConfig.messages.general;
      break;
  }

  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}

export function openWhatsApp(type: WhatsAppInquiryType = "general", customMessage?: string) {
  const url = getWhatsAppUrl(type, customMessage);
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
