import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'UGC Dynamics - Analytics OS',
  description: 'Track your UGC performance across Meta and TikTok',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  )
}
