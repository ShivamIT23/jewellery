import type { JewelleryItem } from "@/config/types"

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, "")
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

export function buildItemEnquiryMessage(
  brandName: string,
  item: JewelleryItem,
  customNote?: string
): string {
  const lines = [
    `Namaste ${brandName},`,
    `I would like to enquire about *${item.name}*`,
    `• Code: ${item.sku}`,
    `• Metal & Purity: ${item.metal} (${item.purity})`,
    `• Weight: ${item.weight}`,
    `• Listed Price: ${item.price}`,
  ]

  if (customNote && customNote.trim().length > 0) {
    lines.push(`• Note: ${customNote.trim()}`)
  }

  lines.push("Please share availability, making details, and showroom viewing slots.")
  return lines.join("\n")
}
