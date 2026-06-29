import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Cormorant_Garamond } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import ScrollToTop from '@/components/ui/ScrollToTop'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.thaistravelho.adv.br'),
  title: {
    default: 'Dra. Thaís Silva Travelho — Advogada Criminalista | OAB/SP 247.890',
    template: '%s | Dra. Thaís Silva Travelho',
  },
  description:
    'Dra. Thaís Silva Travelho, advogada criminalista com mais de 20 anos de atuação em Direito Penal. Ex-Presidente da Comissão de Política Criminal da 36ª Subseção OAB/SP. Atendimento em São Paulo.',
  keywords: [
    'advogada criminalista',
    'direito penal',
    'direito criminal',
    'habeas corpus',
    'defesa criminal',
    'OAB SP',
    'Thaís Travelho',
    'advogada São Paulo',
  ],
  authors: [{ name: 'Dra. Thaís Silva Travelho' }],
  creator: 'Thaís Silva Travelho Advocacia',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.thaistravelho.adv.br',
    siteName: 'Thaís Silva Travelho — Advocacia Criminal',
    title: 'Dra. Thaís Silva Travelho — Advogada Criminalista',
    description:
      'Mais de 20 anos de atuação em Direito Criminal. Ex-Presidente da Comissão de Política Criminal da 36ª Subseção OAB/SP.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dra. Thaís Silva Travelho — Advogada Criminalista',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dra. Thaís Silva Travelho — Advogada Criminalista',
    description: 'Mais de 20 anos de atuação em Direito Criminal. OAB/SP 247.890.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.thaistravelho.adv.br',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-vinho focus:text-white focus:rounded"
          >
            Ir para o conteúdo principal
          </a>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton phone="5511999999999" message="Olá, Dra. Thaís! Gostaria de agendar uma consulta." />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
