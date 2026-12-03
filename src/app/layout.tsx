import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://xolify.com"),
  title: "Xolify — Applied AI, engineered properly",
  description:
    "Xolify builds AI products and delivers AI engineering for organisations that would rather get it right than get it first.",
  openGraph: {
    title: "Xolify",
    description: "Applied AI, engineered properly.",
    url: "https://xolify.com",
    siteName: "Xolify",
    type: "website",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
