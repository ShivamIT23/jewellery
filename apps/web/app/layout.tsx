import type { Metadata } from "next"
import { Bodoni_Moda, Manrope, JetBrains_Mono } from "next/font/google"

import "@workspace/ui/globals.css"
import "./showcase.css"
import { cn } from "@workspace/ui/lib/utils"
import { getClientConfig } from "@/config/client.config"

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
})

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-spec",
})

export function generateMetadata(): Metadata {
  const client = getClientConfig()
  return {
    title: `${client.brandName} — ${client.tagline}`,
    description: client.storyBody,
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        bodoniModa.variable,
        manrope.variable,
        jetbrainsMono.variable
      )}
    >
      <body className="font-body bg-[#FAF7F2] text-[#1A1412]">
        {children}
      </body>
    </html>
  )
}
