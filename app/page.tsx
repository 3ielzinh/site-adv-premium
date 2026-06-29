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
  title: 'Dra. Thaís Silva Travelho — Advogada Criminalista | OAB/SP 247.890',
  description:
    'Dra. Thaís Silva Travelho — Advogada criminalista com mais de 20 anos de atuação em Direito Penal. Ex-Presidente da Comissão de Política Criminal da 36ª Subseção OAB/SP. Atendimento em São Paulo.',
  alternates: {
    canonical: 'https://www.thaistravelho.adv.br',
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
