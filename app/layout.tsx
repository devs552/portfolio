import type { Metadata } from 'next'
// @ts-ignore: Next.js provides CSS module declarations through its generated type setup.
import './globals.css'

export const metadata: Metadata = {
  title: 'Abdullah Shahab Portfolio',
  description: 'Created with Next js',
  generator: 'Abdullah Shahab',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
