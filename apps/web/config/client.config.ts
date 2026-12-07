import type { ClientConfig } from "./types"

/**
 * ============================================================================
 * SINGLE-FILE DYNAMIC CLIENT CONFIGURATION
 * ============================================================================
 * To switch the entire website to another client:
 *   1. Change `ACTIVE_CLIENT_ID` below to any key in `CLIENTS`
 *      (e.g. "neha-jewellers" or "bl-jewellers"), OR
 *   2. Edit any client's details, WhatsApp number, photos, or jewellery items
 *      right in this file.
 *   3. Tip for live demos: You can also pass `?client=bl-jewellers` in the URL
 *      to preview a different client without editing this file.
 * ============================================================================
 */
export const ACTIVE_CLIENT_ID: keyof typeof CLIENTS = "neha-jewellers"

export const CLIENTS: Record<string, ClientConfig> = {
  "neha-jewellers": {
    id: "neha-jewellers",
    brandName: "Neha Jewellers Pvt Ltd",
    shortName: "Neha Jewellers",
    establishedYear: "1988",
    tagline: "Heirloom Gold, Kundan & Certified Diamonds — Chandni Chowk",
    storyTitle: "Three Decades of Chandni Chowk Craftsmanship",
    storyBody:
      "Located in the historic bullion lanes of Kucha Mahajani, Neha Jewellers Pvt Ltd crafts BIS 916 hallmarked gold, hand-set Rajasthani Kundan, and certified solitaire jewellery. Every bridal suite and heirloom piece is finished by master karigars with transparent weight and purity certification.",
    // Replace with the client's real WhatsApp number (country code + number, no '+' or spaces)
    whatsappNumber: "919811000000",
    whatsappGeneralMessage:
      "Namaste Neha Jewellers Pvt Ltd, I would like to schedule a showroom visit or enquire about your jewellery collection.",
    contact: {
      phone: "011-23937590",
      email: "concierge@nehajewellers.in",
      address:
        "Shop No. 1170, Kucha Mahajani, Near Town Hall, Chandni Chowk, Delhi - 110006",
      locality: "Chandni Chowk, Old Delhi",
      hours: "Mon – Sat · 11:30 AM – 8:00 PM",
      mapsUrl:
        "https://maps.google.com/?cid=18432938881170969512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    },
    theme: {
      accent: "#B8860B",
      accentForeground: "#FAF7F2",
      heroBg: "#14100E",
    },
    hero: {
      headline: "Crafted in Pure Gold, Worn for Generations.",
      subheadline:
        "Hallmarked 22K heritage gold, hand-set polki kundan, and certified diamond creations from our flagship showroom in Chandni Chowk.",
      image: "/images/jewellery/hero-bridal.jpg",
      featuredPieceName: "Maharani Polki Bridal Choker",
      primaryCtaLabel: "Explore the Collection",
    },
    trustPillars: [
      {
        title: "BIS 916 Hallmarked",
        detail: "HUID-verified 22K & 18K gold with laser-etched purity stamp.",
        icon: "shield",
      },
      {
        title: "IGI Certified Diamonds",
        detail: "Every solitaire and diamond setting ships with lab grading.",
        icon: "gem",
      },
      {
        title: "100% Exchange Value",
        detail: "Transparent buyback and upgrade policy at prevailing bullion rates.",
        icon: "refresh",
      },
      {
        title: "Bespoke Bridal Studio",
        detail: "Custom trousseau crafting with 3-week artisan turnaround.",
        icon: "sparkles",
      },
    ],
    categories: [
      "All",
      "Bridal",
      "22K Gold",
      "Diamond",
      "Kundan & Polki",
      "Silver",
    ],
    items: [
      {
        id: "nj-01",
        sku: "NJ-KND-104",
        name: "Maharani Polki Bridal Choker",
        category: "Bridal",
        metal: "22K Yellow Gold & Uncut Polki",
        purity: "916 HUID",
        weight: "74.5g",
        price: "₹6,45,000",
        image: "/images/jewellery/hero-bridal.jpg",
        description:
          "Hand-set syndicate polki diamonds framed in 22K gold with Basra-inspired pearl drops and hand-painted meenakari reverse.",
        badge: "Signature Bridal",
      },
      {
        id: "nj-02",
        sku: "NJ-KND-209",
        name: "Noorani Kundan Rani Haar",
        category: "Kundan & Polki",
        metal: "22K Gold, Kundan & Emerald Beads",
        purity: "916 HUID",
        weight: "92.0g",
        price: "₹7,80,000",
        image: "/images/jewellery/kundan-haar.jpg",
        description:
          "Regal multi-strand bridal haar featuring Zambian emerald drops and traditional Jadau kundan work.",
        badge: "Heirloom",
      },
      {
        id: "nj-03",
        sku: "NJ-GLD-312",
        name: "Surya Temple Carved Kadas (Pair)",
        category: "22K Gold",
        metal: "22K Antique Matte Gold",
        purity: "916 HUID",
        weight: "48.2g",
        price: "₹3,95,000",
        image: "/images/jewellery/gold-bangles.jpg",
        description:
          "Intricately sculpted antique gold bridal kadas accented with natural Burmese ruby cabochons and screw-clasp hinge.",
      },
      {
        id: "nj-04",
        sku: "NJ-DMD-401",
        name: "Aanya Solitaire Engagement Ring",
        category: "Diamond",
        metal: "18K Rose & White Gold",
        purity: "750 IGI EF-VVS",
        weight: "4.6g · 1.05 ct",
        price: "₹2,45,000",
        image: "/images/jewellery/diamond-ring.jpg",
        description:
          "IGI-certified 1.05 carat round brilliant solitaire set in a four-prong gallery with micro-pavé shoulders.",
        badge: "Certified Solitaire",
      },
      {
        id: "nj-05",
        sku: "NJ-KND-508",
        name: "Chandni Polki & Emerald Jhumkas",
        category: "Kundan & Polki",
        metal: "22K Gold & Uncut Polki",
        purity: "916 HUID",
        weight: "26.4g",
        price: "₹2,28,000",
        image: "/images/jewellery/polki-jhumka.jpg",
        description:
          "Classic dome jhumkas crowned with uncut polki florets and cascading emerald and pearl fringe.",
      },
      {
        id: "nj-06",
        sku: "NJ-DMD-615",
        name: "Zoya Emerald & Diamond Collar",
        category: "Diamond",
        metal: "18K White Gold",
        purity: "750 IGI VVS1",
        weight: "34.8g · 6.40 ct",
        price: "Price on Request",
        image: "/images/jewellery/diamond-necklace.jpg",
        description:
          "Graduated marquise and pear-cut diamonds paired with octagonal Zambian emeralds for reception evenings.",
        badge: "Couture",
      },
      {
        id: "nj-07",
        sku: "NJ-GLD-703",
        name: "Tara Solitaire Pendant Mangalsutra",
        category: "22K Gold",
        metal: "22K Gold & Natural Diamonds",
        purity: "916 / EF-VVS",
        weight: "11.5g",
        price: "₹1,12,000",
        image: "/images/jewellery/gold-mangalsutra.jpg",
        description:
          "Contemporary everyday mangalsutra with delicate black onyx beads and a radiant diamond-cluster motif.",
      },
      {
        id: "nj-08",
        sku: "NJ-SLV-802",
        name: "Rajwadi Antique Silver Payal",
        category: "Silver",
        metal: "925 Sterling Silver",
        purity: "925 Hallmarked",
        weight: "115.0g",
        price: "₹18,500",
        image: "/images/jewellery/silver-payal.jpg",
        description:
          "Hand-oxidized bridal anklets finished with traditional melodic ghungroo bells and floral filigree.",
      },
    ],
    testimonials: [
      {
        author: "Meera & Rohan Kapoor",
        location: "Civil Lines, Delhi",
        quote:
          "We commissioned our entire wedding trousseau at Neha Jewellers. Their Kundan finishing and transparent weight breakdown gave our family complete peace of mind.",
        piecePurchased: "Maharani Polki Bridal Choker",
      },
      {
        author: "Ananya Malhotra",
        location: "Punjabi Bagh, Delhi",
        quote:
          "Enquired on WhatsApp in the morning and visited their Chandni Chowk showroom the same afternoon—the solitaire ring was ready with full IGI certification.",
        piecePurchased: "Aanya Solitaire Engagement Ring",
      },
      {
        author: "Sunita Agarwal",
        location: "Model Town, Delhi",
        quote:
          "Our family has trusted Neha Jewellers for over twenty years. Their exchange value and karigar detailing are unmatched in Kucha Mahajani.",
        piecePurchased: "Surya Temple Carved Kadas",
      },
    ],
  },

  "bl-jewellers": {
    id: "bl-jewellers",
    brandName: "BL Jewellers",
    shortName: "BL Jewellers",
    establishedYear: "1986",
    tagline: "Fine Bridal Gold, Solitaires & Heritage Polki — New Delhi",
    storyTitle: "Trusted Since 1986 for Bridal & Fine Jewellery",
    storyBody:
      "Serving Delhi families since 1986, BL Jewellers blends timeless North Indian bridal artistry with modern diamond craftsmanship. From bespoke wedding chokers to everyday 22K gold ornaments, every piece is hallmarked, certified, and backed by personalised concierge service.",
    // Replace with BL Jewellers' real WhatsApp number
    whatsappNumber: "919811000000",
    whatsappGeneralMessage:
      "Namaste BL Jewellers, I would like to enquire about your bridal and gold jewellery collection.",
    contact: {
      phone: "011-27040000",
      email: "concierge@bljewellers.in",
      address: "115-D, Kamla Nagar, New Delhi - 110007",
      locality: "Kamla Nagar & Dwarka, New Delhi",
      hours: "Tue – Sun · 11:00 AM – 8:30 PM",
      mapsUrl:
        "https://maps.google.com/?cid=7230919410916293091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    },
    theme: {
      accent: "#9E3B33",
      accentForeground: "#FAF7F2",
      heroBg: "#161011",
    },
    hero: {
      headline: "Timeless Bridal Grace, Crafted Since 1986.",
      subheadline:
        "Discover 22K hallmarked bridal sets, IGI-certified diamond solitaires, and heirloom kundan curated for Delhi weddings.",
      image: "/images/jewellery/kundan-haar.jpg",
      featuredPieceName: "Noorani Kundan Rani Haar",
      primaryCtaLabel: "Browse Bridal & Gold",
    },
    trustPillars: [
      {
        title: "Heritage Since 1986",
        detail: "Nearly four decades of trusted family jewellery patronage.",
        icon: "sparkles",
      },
      {
        title: "100% HUID Hallmarked",
        detail: "Every 22K & 18K ornament carries government-verified HUID.",
        icon: "shield",
      },
      {
        title: "Certified Diamond Atelier",
        detail: "Hand-selected EF-VVS natural diamonds with IGI certificates.",
        icon: "gem",
      },
      {
        title: "Lifetime Maintenance",
        detail: "Complimentary ultrasonic cleaning and polish for all clients.",
        icon: "refresh",
      },
    ],
    categories: [
      "All",
      "Bridal",
      "22K Gold",
      "Diamond",
      "Kundan & Polki",
      "Silver",
    ],
    items: [
      {
        id: "bl-01",
        sku: "BL-KND-101",
        name: "Shahi Bridal Rani Haar",
        category: "Bridal",
        metal: "22K Gold, Kundan & Emerald",
        purity: "916 HUID",
        weight: "88.5g",
        price: "₹7,45,000",
        image: "/images/jewellery/kundan-haar.jpg",
        description:
          "Signature BL Jewellers bridal rani haar set with luminous kundan stones, emerald drops, and hand-braided gold dori.",
        badge: "Bridal Icon",
      },
      {
        id: "bl-02",
        sku: "BL-GLD-204",
        name: "Kamla Heritage Polki Choker",
        category: "Kundan & Polki",
        metal: "22K Gold & Uncut Polki",
        purity: "916 HUID",
        weight: "69.0g",
        price: "₹5,95,000",
        image: "/images/jewellery/hero-bridal.jpg",
        description:
          "Close-set uncut polki bridal choker designed to pair effortlessly with lehengas and Banarasi silks.",
      },
      {
        id: "bl-03",
        sku: "BL-DMD-308",
        name: "Celeste Diamond & Emerald Necklace",
        category: "Diamond",
        metal: "18K White Gold",
        purity: "750 IGI EF-VVS",
        weight: "32.4g · 5.80 ct",
        price: "Price on Request",
        image: "/images/jewellery/diamond-necklace.jpg",
        description:
          "Cocktail collar crafted with precision-matched diamonds and vivid green emeralds.",
        badge: "Reception Edit",
      },
      {
        id: "bl-04",
        sku: "BL-GLD-411",
        name: "22K Antique Filigree Kadas",
        category: "22K Gold",
        metal: "22K Yellow Gold",
        purity: "916 HUID",
        weight: "44.0g",
        price: "₹3,62,000",
        image: "/images/jewellery/gold-bangles.jpg",
        description:
          "Twin bridal gold kadas showcasing traditional granulation and ruby accents.",
      },
      {
        id: "bl-05",
        sku: "BL-DMD-502",
        name: "Eterna Solitaire Ring",
        category: "Diamond",
        metal: "18K Rose Gold",
        purity: "750 IGI VVS1",
        weight: "4.2g · 0.90 ct",
        price: "₹2,10,000",
        image: "/images/jewellery/diamond-ring.jpg",
        description:
          "Minimalist solitaire engagement ring with crisp pavé band and cathedral setting.",
      },
      {
        id: "bl-06",
        sku: "BL-KND-607",
        name: "Rajasthani Polki Jhumkas",
        category: "Kundan & Polki",
        metal: "22K Gold & Polki",
        purity: "916 HUID",
        weight: "24.8g",
        price: "₹2,15,000",
        image: "/images/jewellery/polki-jhumka.jpg",
        description:
          "Lightweight bell jhumkas with emerald drops and delicate pearl cluster detailing.",
      },
      {
        id: "bl-07",
        sku: "BL-GLD-709",
        name: "Modern Solitaire Mangalsutra",
        category: "22K Gold",
        metal: "22K Gold & Diamond",
        purity: "916 HUID",
        weight: "10.8g",
        price: "₹1,05,000",
        image: "/images/jewellery/gold-mangalsutra.jpg",
        description:
          "Refined everyday mangalsutra crafted for modern working brides.",
      },
      {
        id: "bl-08",
        sku: "BL-SLV-805",
        name: "Bridal Ghungroo Silver Payal",
        category: "Silver",
        metal: "925 Sterling Silver",
        purity: "925 Hallmarked",
        weight: "110.0g",
        price: "₹17,200",
        image: "/images/jewellery/silver-payal.jpg",
        description:
          "Traditional handcrafted sterling silver bridal anklets with antique oxidized patina.",
      },
    ],
    testimonials: [
      {
        author: "Priya & Karan Verma",
        location: "Model Town, Delhi",
        quote:
          "BL Jewellers in Kamla Nagar has been our family jeweller for three weddings. Their bridal polki sets look breathtaking in person.",
        piecePurchased: "Shahi Bridal Rani Haar",
      },
      {
        author: "Ritu Sharma",
        location: "Dwarka, New Delhi",
        quote:
          "Loved how easy it was to shortlist designs online and confirm weights and making charges on WhatsApp before visiting.",
        piecePurchased: "Eterna Solitaire Ring",
      },
      {
        author: "Nidhi Bansal",
        location: "Pitampura, Delhi",
        quote:
          "Zero pressure, honest purity testing, and gorgeous craftsmanship on our daughter's wedding kadas.",
        piecePurchased: "22K Antique Filigree Kadas",
      },
    ],
  },
}

export function getClientConfig(clientId?: string | null): ClientConfig {
  if (clientId && clientId in CLIENTS) {
    return CLIENTS[clientId]!
  }
  return CLIENTS[ACTIVE_CLIENT_ID] ?? Object.values(CLIENTS)[0]!
}
