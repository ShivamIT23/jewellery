export interface JewelleryItem {
  id: string
  sku: string
  name: string
  category: string
  metal: string
  purity: string
  weight: string
  price: string
  image: string
  description: string
  badge?: string
}

export interface TrustPillar {
  title: string
  detail: string
  icon: "shield" | "gem" | "refresh" | "sparkles"
}

export interface Testimonial {
  author: string
  location: string
  quote: string
  piecePurchased: string
}

export interface ClientConfig {
  id: string
  brandName: string
  shortName: string
  establishedYear: string
  tagline: string
  storyTitle: string
  storyBody: string
  whatsappNumber: string
  whatsappGeneralMessage: string
  contact: {
    phone: string
    email: string
    address: string
    locality: string
    hours: string
    mapsUrl: string
  }
  theme: {
    accent: string
    accentForeground: string
    heroBg: string
  }
  hero: {
    headline: string
    subheadline: string
    image: string
    featuredPieceName: string
    primaryCtaLabel: string
  }
  trustPillars: TrustPillar[]
  categories: string[]
  items: JewelleryItem[]
  testimonials: Testimonial[]
}
