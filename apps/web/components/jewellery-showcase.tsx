"use client"

import { useMemo, useState } from "react"
import {
  ArrowUpRight,
  Clock,
  Gem,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react"

import type { ClientConfig, JewelleryItem, TrustPillar } from "@/config/types"
import { buildItemEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp"

interface JewelleryShowcaseProps {
  client: ClientConfig
}

function PillarIcon({ icon }: { icon: TrustPillar["icon"] }) {
  const cls = "size-4 shrink-0"
  switch (icon) {
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />
    case "gem":
      return <Gem className={cls} aria-hidden="true" />
    case "refresh":
      return <RefreshCw className={cls} aria-hidden="true" />
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />
  }
}

export function JewelleryShowcase({ client }: JewelleryShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [activeItem, setActiveItem] = useState<JewelleryItem | null>(null)
  const [customNote, setCustomNote] = useState<string>("")

  const filteredItems = useMemo(() => {
    return client.items.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory
      const q = searchQuery.trim().toLowerCase()
      const matchesQuery =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.metal.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [client.items, selectedCategory, searchQuery])

  const generalWhatsAppUrl = buildWhatsAppUrl(
    client.whatsappNumber,
    client.whatsappGeneralMessage
  )

  const heroFeaturedItem =
    client.items.find((i) => i.name === client.hero.featuredPieceName) ??
    client.items[0]

  const heroItemWhatsAppUrl = heroFeaturedItem
    ? buildWhatsAppUrl(
        client.whatsappNumber,
        buildItemEnquiryMessage(client.brandName, heroFeaturedItem)
      )
    : generalWhatsAppUrl

  const openItemModal = (item: JewelleryItem) => {
    setActiveItem(item)
    setCustomNote("")
  }

  return (
    <div
      style={
        {
          "--client-accent": client.theme.accent,
          "--client-hero-bg": client.theme.heroBg,
        } as React.CSSProperties
      }
      className="min-h-screen bg-[#FAF7F2] text-[#1A1412]"
    >
      {/* Top Navigation */}
      <header
        style={{ backgroundColor: client.theme.heroBg }}
        className="sticky top-0 z-40 border-b border-white/10 text-[#FAF7F2]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#" className="group flex flex-col">
            <span className="font-display text-xl font-semibold tracking-tight text-[#FAF7F2] sm:text-2xl">
              {client.brandName}
            </span>
            <span className="font-spec text-[11px] tracking-widest text-[#FAF7F2]/60 uppercase">
              Est. {client.establishedYear} · {client.contact.locality}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-sm font-medium text-[#FAF7F2]/80 md:flex"
          >
            <a
              href="#collection"
              className="transition-colors hover:text-[#FAF7F2]"
            >
              Collection
            </a>
            <a
              href="#heritage"
              className="transition-colors hover:text-[#FAF7F2]"
            >
              Heritage
            </a>
            <a
              href="#showroom"
              className="transition-colors hover:text-[#FAF7F2]"
            >
              Showroom
            </a>
          </nav>

          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1D4E3E] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#235F4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>WhatsApp Concierge</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        style={{ backgroundColor: client.theme.heroBg }}
        className="relative overflow-hidden text-[#FAF7F2]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl leading-[1.06] font-medium tracking-[-0.02em] text-balance text-[#FAF7F2] sm:text-5xl lg:text-6xl">
              {client.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF7F2]/75 sm:text-lg">
              {client.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                style={{ backgroundColor: client.theme.accent }}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide text-[#FAF7F2] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
              >
                <span>{client.hero.primaryCtaLabel}</span>
              </a>
              <a
                href={client.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
              >
                <MapPin className="size-4" aria-hidden="true" />
                <span>Visit Showroom</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/65">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden="true" />
                {client.contact.hours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="size-3.5" aria-hidden="true" />
                {client.contact.phone}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/30">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={client.hero.image}
                  alt={client.hero.featuredPieceName}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#1A1412]/90 px-5 py-4">
                <div>
                  <p className="font-display text-lg text-[#FAF7F2]">
                    {client.hero.featuredPieceName}
                  </p>
                  {heroFeaturedItem && (
                    <p className="font-spec text-xs text-[#FAF7F2]/65">
                      {heroFeaturedItem.purity} · {heroFeaturedItem.weight} ·{" "}
                      {heroFeaturedItem.price}
                    </p>
                  )}
                </div>
                <a
                  href={heroItemWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4E3E] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#235F4B]"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Craftsmanship Strip */}
      <section className="border-b border-[#1A1412]/10 bg-[#F4EFE6]">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#1A1412]/10 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:grid-cols-4">
          {client.trustPillars.map((pillar) => (
            <div key={pillar.title} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div
                style={{ color: client.theme.accent }}
                className="flex items-center gap-2 text-sm font-semibold"
              >
                <PillarIcon icon={pillar.icon} />
                <span className="text-[#1A1412]">{pillar.title}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A403A]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Jewellery Showcase Catalogue */}
      <section id="collection" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A1412]/15 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#1A1412] sm:text-4xl">
              Curated Jewellery Showcase
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4A403A]">
              Select any creation below to enquire directly with {client.shortName} on
              WhatsApp with its code, purity, and weight pre-filled.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#4A403A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, metal, or code..."
              aria-label="Search jewellery"
              className="w-full rounded-full border border-[#1A1412]/20 bg-white py-2.5 pr-4 pl-10 text-sm text-[#1A1412] placeholder:text-[#6E6259] focus:border-[#1A1412] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Jewellery categories"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {client.categories.map((category) => {
            const isSelected = selectedCategory === category
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                style={
                  isSelected
                    ? {
                        backgroundColor: "#1A1412",
                        color: "#FAF7F2",
                        borderColor: "#1A1412",
                      }
                    : undefined
                }
                className="cursor-pointer rounded-full border border-[#1A1412]/20 bg-transparent px-4 py-2 text-xs font-medium tracking-wide text-[#1A1412] transition-colors hover:border-[#1A1412]/50 sm:text-sm"
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#1A1412]/15 bg-white/60 p-12 text-center">
            <p className="font-display text-2xl text-[#1A1412]">
              No pieces match your filter
            </p>
            <p className="mt-2 text-sm text-[#4A403A]">
              Try clearing your search or selecting &ldquo;All&rdquo; categories, or
              message us on WhatsApp for custom bridal orders.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All")
                setSearchQuery("")
              }}
              className="mt-5 cursor-pointer rounded-full border border-[#1A1412] px-5 py-2 text-xs font-semibold text-[#1A1412] hover:bg-[#1A1412] hover:text-[#FAF7F2]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => {
              const itemWaUrl = buildWhatsAppUrl(
                client.whatsappNumber,
                buildItemEnquiryMessage(client.brandName, item)
              )

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between border-b border-[#1A1412]/12 pb-6"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EFE9DF]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      {item.badge && (
                        <span className="absolute top-3 left-3 rounded-full bg-[#1A1412]/85 px-3 py-1 text-[11px] font-medium tracking-wide text-[#FAF7F2] backdrop-blur-sm">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="font-spec text-[11px] tracking-wider text-[#5C5048] uppercase">
                        {item.sku} · {item.purity}
                      </span>
                      <span className="font-spec text-[11px] text-[#5C5048]">
                        {item.weight}
                      </span>
                    </div>

                    <h3 className="font-display mt-1.5 text-xl leading-snug font-medium text-[#1A1412]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#5C5048]">{item.metal}</p>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#4A403A]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <div className="mb-3 flex items-baseline justify-between">
                      <span
                        style={{ color: client.theme.accent }}
                        className="font-display text-lg font-semibold"
                      >
                        {item.price}
                      </span>
                      <button
                        onClick={() => openItemModal(item)}
                        className="cursor-pointer text-xs font-medium text-[#1A1412] underline decoration-[#1A1412]/30 underline-offset-4 transition-colors hover:decoration-[#1A1412]"
                      >
                        View Details
                      </button>
                    </div>

                    <a
                      href={itemWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4E3E] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#235F4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E3E]"
                    >
                      <MessageCircle className="size-3.5" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Heritage Story & Client Reviews */}
      <section
        id="heritage"
        className="border-y border-[#1A1412]/10 bg-[#F4EFE6] py-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-tight font-medium text-[#1A1412] sm:text-4xl">
              {client.storyTitle}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A403A]">
              {client.storyBody}
            </p>
            <div className="mt-8">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1412] px-6 py-3 text-sm font-semibold text-[#1A1412] transition-colors hover:bg-[#1A1412] hover:text-[#FAF7F2]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Request Custom Bridal Consultation</span>
              </a>
            </div>
          </div>

          <div className="grid gap-6 lg:col-span-7 sm:grid-cols-3 lg:grid-cols-1">
            {client.testimonials.map((t) => (
              <blockquote
                key={t.author}
                className="border-t border-[#1A1412]/15 pt-5 first:border-t-0 first:pt-0 lg:border-t lg:pt-5 lg:first:border-t"
              >
                <p className="font-display text-lg leading-relaxed text-[#1A1412] italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5048]">
                  <span className="font-semibold text-[#1A1412]">
                    {t.author} · {t.location}
                  </span>
                  <span className="font-spec">{t.piecePurchased}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom & Footer */}
      <footer
        id="showroom"
        style={{ backgroundColor: client.theme.heroBg }}
        className="text-[#FAF7F2]"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-medium text-[#FAF7F2] sm:text-4xl">
                Visit {client.brandName}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FAF7F2]/75">
                Experience our hallmarked gold, diamond, and bridal collections in
                person or reserve a piece ahead of your visit via WhatsApp.
              </p>

              <dl className="mt-8 grid gap-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-spec text-[11px] tracking-wider text-[#FAF7F2]/55 uppercase">
                    Showroom Address
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-[#FAF7F2]/90">
                    {client.contact.address}
                  </dd>
                </div>
                <div>
                  <dt className="font-spec text-[11px] tracking-wider text-[#FAF7F2]/55 uppercase">
                    Hours & Telephone
                  </dt>
                  <dd className="mt-1.5 text-[#FAF7F2]/90">
                    {client.contact.hours}
                  </dd>
                  <dd className="mt-1 text-[#FAF7F2]/80">
                    {client.contact.phone} · {client.contact.email}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={client.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:border-white/50 hover:bg-white/5"
              >
                <MapPin className="size-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1D4E3E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#235F4B]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/55">
            <span>
              © {new Date().getFullYear()} {client.brandName}. All rights reserved.
            </span>
            <span>BIS 916 HUID Hallmarked · IGI Certified</span>
          </div>
        </div>
      </footer>

      {/* Quick Detail & Custom WhatsApp Enquiry Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-jewellery-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#FAF7F2] text-[#1A1412] shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveItem(null)}
              aria-label="Close jewellery details"
              className="absolute top-3 right-3 z-10 cursor-pointer rounded-full bg-[#FAF7F2]/90 p-2 text-[#1A1412] shadow-sm transition-colors hover:bg-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="aspect-[4/5] w-full bg-[#EFE9DF] md:aspect-auto md:h-full">
              <img
                src={activeItem.image}
                alt={activeItem.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-spec text-[11px] tracking-wider text-[#5C5048] uppercase">
                  {activeItem.category} · {activeItem.sku}
                </p>
                <h3
                  id="modal-jewellery-title"
                  className="font-display mt-2 text-2xl font-medium text-[#1A1412] sm:text-3xl"
                >
                  {activeItem.name}
                </h3>
                <p
                  style={{ color: client.theme.accent }}
                  className="font-display mt-2 text-xl font-semibold"
                >
                  {activeItem.price}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4A403A]">
                  {activeItem.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-[#1A1412]/12 py-4 text-xs">
                  <div>
                    <dt className="text-[#5C5048]">Metal</dt>
                    <dd className="mt-0.5 font-semibold text-[#1A1412]">
                      {activeItem.metal}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5048]">Purity / Cert</dt>
                    <dd className="font-spec mt-0.5 font-semibold text-[#1A1412]">
                      {activeItem.purity}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5048]">Approx. Weight</dt>
                    <dd className="font-spec mt-0.5 font-semibold text-[#1A1412]">
                      {activeItem.weight}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5048]">Showroom</dt>
                    <dd className="mt-0.5 font-semibold text-[#1A1412]">
                      {client.shortName}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <label
                    htmlFor="whatsapp-custom-note"
                    className="block text-xs font-medium text-[#4A403A]"
                  >
                    Optional note for WhatsApp (e.g., ring size, customization,
                    viewing date)
                  </label>
                  <textarea
                    id="whatsapp-custom-note"
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g., Looking for bridal trial this Saturday around 4 PM"
                    className="mt-1.5 w-full rounded-xl border border-[#1A1412]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A1412] placeholder:text-[#6E6259] focus:border-[#1A1412] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={buildWhatsAppUrl(
                    client.whatsappNumber,
                    buildItemEnquiryMessage(
                      client.brandName,
                      activeItem,
                      customNote
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4E3E] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#235F4B]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>Send Enquiry for &ldquo;{activeItem.name}&rdquo;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
