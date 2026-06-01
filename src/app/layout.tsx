import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Providers from "@/components/Providers"

export const metadata: Metadata = {
  title: "CompIntel — Compensation Intelligence",
  description: "Real salary data from Indian tech companies. Compare, analyze, and understand compensation across levels.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0a0a0f] antialiased">
        <Providers>
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
