import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Credentials from '@/components/home/Credentials'
import Apresentacao from '@/components/home/Apresentacao'
import AreasAtuacao from '@/components/home/AreasAtuacao'
import Diferenciais from '@/components/home/Diferenciais'
import PublicacoesRecentes from '@/components/home/PublicacoesRecentes'
import ContatoSection from '@/components/home/ContatoSection'
import SchemaOrg from '@/components/seo/SchemaOrg'

export const metadata: Metadata = {
  title: 'Dra. Advogada Responsável — Advogada Criminalista | OAB/UF 000.000',
  description:
    'Dra. Advogada Responsável — Advogada criminalista com mais de 20 anos de atuação em Direito Penal. Ex-Presidente da Comissão de Política Criminal da 36ª Subseção OAB/UF. Atendimento em sua região.',
  alternates: {
    canonical: 'https://www.exemplo-advocacia.com.br',
  },
}

export default function HomePage() {
  return (
    <>
      <SchemaOrg />
      <Hero />
      <Credentials />
      <Apresentacao />
      <AreasAtuacao />
      <Diferenciais />
      <PublicacoesRecentes />
      <ContatoSection />
    </>
  )
}

