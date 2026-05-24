import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contract Renewal Risk Scorer — Predict B2B Renewal Likelihood',
  description: 'Analyze email patterns, meeting frequency, and support ticket sentiment to generate renewal risk scores for B2B contracts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="374a329c-d02a-43e7-b43a-017eb7871cef"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
