import "./globals.css"
import React from "react"

export const metadata = {
  title: "Shoe Store",
  description: "A simple shoe store built with Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  )
}