import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NeoGreens',
  description: 'One scoop of NeoGreens delivers 60+ nutrients—gentle, everyday support you can feel.',
  icons: {
    icon: 'https://neogreens.com/wp-content/themes/neogreen/assets/img/favicon.svg',
    shortcut: 'https://neogreens.com/wp-content/themes/neogreen/assets/img/favicon.svg',
    apple: 'https://neogreens.com/wp-content/themes/neogreen/assets/img/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
