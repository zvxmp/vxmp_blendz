import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import Header from "@/components/layout/header"
import WhatsAppWidget from "@/components/widgets/whatsapp-widget"
import GoogleAnalytics from "@/components/analytics/google-analytics"
import PageTransition from "@/components/layout/page-transition"
import BackgroundMusic from "@/components/layout/background-music"
import { Suspense } from "react"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Vxmp Blendz - Beauty for All",
  description:
    "Premier unisex salon in India offering haircuts, styling, nail care, beauty treatments, and makeup services for men and women.",
  keywords: "unisex salon, beauty salon India, haircuts, hairstyling, nail care, beauty treatments, makeup services",
  openGraph: {
    title: "Vxmp Blendz - Beauty for All",
    description:
      "Premier unisex salon in India offering haircuts, styling, nail care, beauty treatments, and makeup services for men and women.",
    images: ["/images/og-image.jpg"],
    type: "website",
    locale: "en_IN",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans`}>
        <Suspense fallback={null}>
          <GoogleAnalytics />
          <PageTransition />
          <BackgroundMusic />
          <Header />
          <main>{children}</main>
          <WhatsAppWidget />
        </Suspense>
      </body>
    </html>
  )
}
