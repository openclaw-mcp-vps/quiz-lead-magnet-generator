import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Quiz Lead Magnet Generator — Create Viral Quizzes That Capture Qualified Leads',
  description: 'Generate interactive quizzes with smart branching logic, lead capture forms, and email integration for content creators, coaches, and marketers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9985e979-ac31-434a-8d7f-100ee97f05be"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
