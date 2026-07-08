import type { Metadata } from 'next'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import Breadcrumb from '@/components/ui/Breadcrumb'
import {
  Shield, Scale, Building2, Heart, Wallet, Key, Gavel, Search, Briefcase,
  ArrowRight,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Áreas de Atuação',
  description:
    'Conheça as áreas de atuação da Dra. Advogada Responsável: defesa criminal, habeas corpus, lavagem de capitais, execução penal, investigação defensiva e mais.',
  alternates: { canonical: 'https://www.exemplo-advocacia.com.br/atuacao' },
}

const areas = [
  {
    icon: Shield,
    title: 'Crimes de Organização Criminosa',
    description: 'Defesa técnica em casos envolvendo organizações criminosas, com atuação estratégica desde a fase investigativa até o julgamento.',
    href: '/atuacao/organizacao-criminosa',
  },
  {
    icon: Wallet,
    title: 'Lavagem de Capitais',
    description: 'Análise e defesa em processos de lavagem de dinheiro, ocultação de bens e crimes correlatos ao sistema financeiro.',
    href: '/atuacao/lavagem-de-capitais',
  },
  {
    icon: Building2,
    title: 'Crimes Contra a Administração Pública',
    description: 'Defesa em crimes como corrupção ativa e passiva, peculato, concussão, prevaricação e demais delitos funcionais.',
    href: '/atuacao/crimes-administracao-publica',
  },
  {
    icon: Heart,
    title: 'Crimes Contra a Vida',
    description: 'Atuação especializada no Tribunal do Júri, com preparação estratégica de teses defensivas e acompanhamento de toda a instrução criminal.',
    href: '/atuacao/crimes-contra-a-vida',
  },
  {
    icon: Scale,
    title: 'Crimes Patrimoniais',
    description: 'Defesa em crimes de furto, roubo, extorsão, estelionato, fraudes e demais delitos que lesam o patrimônio alheio.',
    href: '/atuacao/crimes-patrimoniais',
  },
  {
    icon: Key,
    title: 'Habeas Corpus',
    description: 'Instrumento processual imprescindível para proteção da liberdade de locomoção em casos de prisão ilegal, abusiva ou desproporcional.',
    href: '/atuacao/habeas-corpus',
  },
  {
    icon: Gavel,
    title: 'Execução Penal',
    description: 'Acompanhamento na fase executiva: progressão de regime, livramento condicional, remição de pena e tutela dos direitos do condenado.',
    href: '/atuacao/execucao-penal',
  },
  {
    icon: Search,
    title: 'Investigação Defensiva',
    description: 'Coleta autônoma de provas e elementos favoráveis à defesa, com atuação proativa na fase pré-processual.',
    href: '/atuacao/investigacao-defensiva',
  },
  {
    icon: Briefcase,
    title: 'Consultoria Jurídica Criminal',
    description: 'Orientação preventiva para pessoas físicas e jurídicas sobre gestão de riscos penais, compliance e due diligence criminal.',
    href: '/atuacao/consultoria-juridica-criminal',
  },
]

export default function AtuacaoPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-grafite" aria-label="Cabeçalho">
        <div className="container-site">
          <Breadcrumb items={[{ label: 'Atuação' }]} light />
          <div className="mt-8 max-w-2xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">Áreas de Atuação</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-lg text-white font-semibold leading-tight">
                Atuação técnica em Direito Criminal
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-white/60 mt-4 leading-relaxed max-w-xl">
                Com mais de 20 anos de experiência, a Dra. Advogada Responsável atua em diferentes
                vertentes do Direito Penal, com rigor técnico e comprometimento com cada caso.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Grid de áreas */}
      <section aria-label="Áreas de atuação" className="section-padding bg-offwhite dark:bg-grafite">
        <div className="container-site">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-color)]">
            {areas.map((area, i) => {
              const Icon = area.icon
              return (
                <Reveal key={area.title} delay={i * 0.05}>
                  <Link
                    href={area.href}
                    className="group block bg-white dark:bg-grafite-light p-8 hover:bg-vinho dark:hover:bg-vinho transition-all duration-300 focus-ring h-full"
                  >
                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-vinho dark:text-dourado group-hover:text-dourado mb-6 transition-colors"
                      aria-hidden="true"
                    />
                    <h2 className="font-heading text-xl font-semibold text-grafite dark:text-offwhite group-hover:text-white mb-3 transition-colors">
                      {area.title}
                    </h2>
                    <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 group-hover:text-white/70 leading-relaxed mb-5 transition-colors">
                      {area.description}
                    </p>
                    <span className="inline-flex items-center gap-2 font-body text-xs tracking-[0.12em] uppercase text-dourado group-hover:text-dourado/80 transition-colors">
                      Saiba mais
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-vinho" aria-label="Entre em contato">
        <div className="container-site text-center">
          <Reveal>
            <h2 className="font-heading text-display-sm text-white font-light mb-4">
              Precisa de orientação jurídica?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-body text-sm text-white/70 mb-8 max-w-md mx-auto">
              Entre em contato para agendar uma consulta e receber orientação sobre seu caso.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link href="/contato" className="btn-secondary">
              Falar com a Dra. Advogada
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

