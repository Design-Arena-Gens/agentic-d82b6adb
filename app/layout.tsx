import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tally Prime Email System',
  description: 'Custom email feature for Tally Prime with Ledger Statement PDF',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
