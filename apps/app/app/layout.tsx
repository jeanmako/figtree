import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import "@figtree/ui/globals.css"
import "flag-icons/css/flag-icons.min.css"
import { Providers } from "@/components/providers"
import { cn } from "@figtree/ui/lib/utils"

const inter = localFont({
  src: "../fonts/Inter.woff2",
  variable: "--font-sans",
  weight: "300 900",
  display: "swap",
  style: "normal",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "overflow-hidden antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
