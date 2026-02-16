import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "OpenGradient Card Generator",
  description: "Create your premium OpenGradient community member card",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
