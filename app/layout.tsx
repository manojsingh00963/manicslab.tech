import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  keywords: ['Manoj Singh', 'Full Stack Developer', 'MERN', 'React', 'Next.js', 'AI', 'Portfolio'],
  openGraph: { title: 'Manoj Singh — Full Stack & AI Developer', description: 'An interactive 3D studio portfolio: projects, stack and an AI guide.', type: 'website' },
  title: 'Manoj Singh // Digital System',
  description: 'Manoj Singh is a software developer building full-stack and AI-powered digital systems across interfaces, APIs, databases, automation, and deployment.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050507',
  width: 'device-width',
  initialScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
