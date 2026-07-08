import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import {
  Shield,
  Scale,
  Building2,
  Heart,
  Wallet,
  Key,
  Gavel,
  Search,
  Briefcase,
} from 'lucide-react'

const areas = [
  {
    icon: Shield,
    title: 'Crimes de Organização Criminosa',
    description: 'Defesa técnica em casos envolvendo organizações criminosas, com atuação estratégica desde a fase investigativa.',
    href: '/atuacao/organizacao-criminosa',
  },
  {
    icon: Wallet,
    title: 'Lavagem de Capitais',
    description: 'Análise e defesa em processos de lavagem de dinheiro e crimes correlatos ao sistema financeiro.',
    href: '/atuacao/lavagem-de-capitais',
  },
  {
    icon: Building2,
    title: 'Crimes Contra a Administração Pública',
    description: 'Defesa em crimes como corrupção, peculato, concussão e demais delitos funcionais.',
    href: '/atuacao/crimes-administracao-publica',
  },
  {
    icon: Heart,
    title: 'Crimes Contra a Vida',
    description: 'Atuação no Tribunal do Júri, com preparação estratégica de teses defensivas.',
    href: '/atuacao/crimes-contra-a-vida',
  },
  {
    icon: Scale,
    title: 'Crimes Patrimoniais',
    description: 'Defesa em crimes de furto, roubo, estelionato, fraudes e delitos patrimoniais em geral.',
    href: '/atuacao/crimes-patrimoniais',
  },
  {
    icon: Key,
    title: 'Habeas Corpus',
    description: 'Instrumento processual para proteção da liberdade de locomoção em casos de prisão ilegal ou abusiva.',
    href: '/atuacao/habeas-corpus',
  },
  {
    icon: Gavel,
    title: 'Execução Penal',
    description: 'Acompanhamento de condenados na fase executiva, progressão de regime, livramento condicional e direitos do preso.',
    href: '/atuacao/execucao-penal',
  },
  {
    icon: Search,
    title: 'Investigação Defensiva',
    description: 'Coleta de provas e atuação proativa na fase pré-processual para construção sólida da defesa.',
    href: '/atuacao/investigacao-defensiva',
  },
  {
    icon: Briefcase,
    title: 'Consultoria Jurídica Criminal',
    description: 'Orientação preventiva para empresas e pessoas físicas sobre compliance e riscos penais.',
    href: '/atuacao/consultoria-juridica-criminal',
  },
]

export default function AreasAtuacao() {
  return (
    <section
      aria-labelledby="areas-heading"
      className="section-padding bg-offwhite dark:bg-grafite"
    >
      <div className="container-site">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <Reveal>
            <span className="section-label block mb-4">Áreas de Atuação</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="areas-heading" className="section-heading mb-6">
              Atuação técnica e comprometida em Direito Penal
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed">
              Com sólida experiência em diferentes vertentes do Direito Criminal, a Dra. Advogada
              Sobrenome oferece defesa técnica fundamentada na lei, com atenção às particularidades
              de cada caso.
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-color)]">
          {areas.map((area, i) => {
            const Icon = area.icon
            return (
              <Reveal key={area.title} delay={i * 0.05}>
                <Link
                  href={area.href}
                  className="group block bg-white dark:bg-grafite-light p-8 hover:bg-vinho dark:hover:bg-vinho transition-all duration-300 focus-ring h-full"
                  aria-label={`Ver mais sobre ${area.title}`}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-vinho dark:text-dourado group-hover:text-dourado transition-colors duration-300 mb-6"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-xl font-semibold text-grafite dark:text-offwhite group-hover:text-white mb-3 transition-colors">
                    {area.title}
                  </h3>
                  <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 group-hover:text-white/70 leading-relaxed transition-colors">
                    {area.description}
                  </p>
                  <span className="mt-6 inline-block font-body text-xs tracking-[0.15em] uppercase text-dourado group-hover:text-dourado/80 transition-colors">
                    Saiba mais →
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link href="/atuacao" className="btn-primary">
            Ver todas as áreas
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

