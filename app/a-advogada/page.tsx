import type { Metadata } from 'next'
import Image from 'next/image'
import Reveal from '@/components/ui/Reveal'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Link from 'next/link'
import { Award, BookOpen, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'A Advogada',
  description:
    'Conheça a trajetória da Dra. Advogada Responsável — mais de 20 anos de atuação em Direito Criminal, ex-presidente de Comissão da OAB/UF e sólida experiência institucional.',
  alternates: {
    canonical: 'https://www.exemplo-advocacia.com.br/a-advogada',
  },
}

const timeline = [
  {
    period: '2000 — Início da Carreira',
    title: 'Início na advocacia criminal',
    description:
      'Formação em Direito e início da trajetória dedicada ao Direito Penal, com atuação em defesa criminal em sua região.',
  },
  {
    period: 'Atuação Contínua',
    title: 'Consolidação na área criminal',
    description:
      'Construção de sólida experiência em crimes complexos, incluindo lavagem de capitais, crimes contra a administração pública e defesas no Tribunal do Júri.',
  },
  {
    period: 'OAB/UF — 36ª Subseção',
    title: 'Presidência da Comissão de Política Criminal',
    description:
      'Ex-Presidente da Comissão de Política Criminal e Penitenciária da 36ª Subseção da OAB/UF, com atuação relevante na defesa dos direitos das pessoas presas e na formulação de políticas públicas.',
  },
  {
    period: 'Atuação Institucional',
    title: 'Comissão de Direitos e Prerrogativas',
    description:
      'Integrante da Comissão de Direitos e Prerrogativas da OAB/UF, contribuindo para a defesa das prerrogativas dos advogados e dos direitos fundamentais.',
  },
  {
    period: 'Hoje',
    title: 'Advocacia criminal plena',
    description:
      'Mais de 20 anos de dedicação ao Direito Criminal, com atuação em casos de alta complexidade e comprometimento com a defesa dos direitos dos clientes.',
  },
]

const atuacaoInstitucional = [
  {
    icon: Award,
    title: 'Ex-Presidente',
    subtitle: 'Comissão de Política Criminal e Penitenciária',
    detail: '36ª Subseção da OAB/UF',
  },
  {
    icon: Users,
    title: 'Integrante',
    subtitle: 'Comissão de Direitos e Prerrogativas',
    detail: 'OAB/UF',
  },
  {
    icon: BookOpen,
    title: 'Registro Profissional',
    subtitle: 'OAB/UF 000.000',
    detail: 'Advogada regularmente inscrita',
  },
]

export default function AAdvogadaPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-grafite" aria-label="Cabeçalho da página">
        <div className="container-site">
          <Breadcrumb items={[{ label: 'A Advogada' }]} light />
          <div className="mt-8 max-w-2xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">Perfil profissional</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-lg text-white font-light leading-tight">
                Dra.{' '}
                <span className="font-semibold italic">Advogada</span>
                <br />
                <span className="font-semibold">Sobrenome</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-white/60 mt-4 leading-relaxed">
                Advogada criminalista · OAB/UF 000.000
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Biografia */}
      <section aria-labelledby="bio-heading" className="section-padding bg-white dark:bg-grafite-light">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Foto placeholder */}
            <Reveal direction="left">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full border border-dourado/30" aria-hidden="true" />
                <div className="relative aspect-[3/4] bg-offwhite dark:bg-grafite overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80"
                    alt="Dra. Advogada Responsável — Advogada Criminalista"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 45vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-grafite/20 to-transparent" aria-hidden="true" />
                </div>
              </div>
            </Reveal>

            {/* Bio texto */}
            <div>
              <Reveal>
                <span className="section-label block mb-4">Biografia</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 id="bio-heading" className="font-heading text-display-sm text-grafite dark:text-offwhite mb-6">
                  Uma trajetória de dedicação ao Direito Criminal
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="gold-line mb-8" aria-hidden="true" />
              </Reveal>
              {[
                'A Dra. Advogada Responsável é advogada criminalista com mais de 20 anos de experiência na área do Direito Penal. Ao longo de sua carreira, construiu uma sólida trajetória na defesa criminal, atuando em casos de alta complexidade com rigor técnico e compromisso com a garantia dos direitos fundamentais.',
                'Sua atuação institucional junto à OAB/UF evidencia o engajamento da Dra. Advogada com o desenvolvimento da advocacia e com a proteção dos direitos das pessoas. Como Ex-Presidente da Comissão de Política Criminal e Penitenciária da 36ª Subseção da OAB/UF, contribuiu ativamente para discussões sobre política penitenciária e direitos dos encarcerados.',
                'Integrante da Comissão de Direitos e Prerrogativas da OAB/UF, a Dra. Advogada Responsável alia a experiência prática da advocacia criminal à participação ativa nas instâncias representativas da profissão, sempre em defesa dos direitos dos advogados e dos jurisdicionados.',
              ].map((text, i) => (
                <Reveal key={i} delay={0.2 + i * 0.08}>
                  <p className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed mb-4">
                    {text}
                  </p>
                </Reveal>
              ))}

              <Reveal delay={0.5}>
                <Link href="/contato" className="btn-primary mt-6">
                  Agendar consulta
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Atuação Institucional */}
      <section aria-labelledby="institucional-heading" className="section-padding bg-offwhite dark:bg-grafite">
        <div className="container-site">
          <div className="text-center max-w-xl mx-auto mb-14">
            <Reveal>
              <span className="section-label block mb-4">Atuação Institucional</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="institucional-heading" className="section-heading">
                Participação na OAB/UF
              </h2>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--border-color)]">
            {atuacaoInstitucional.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="bg-white dark:bg-grafite-light p-10">
                    <Icon size={24} strokeWidth={1.5} className="text-dourado mb-6" aria-hidden="true" />
                    <p className="font-heading text-xl font-semibold text-grafite dark:text-offwhite mb-1">
                      {item.title}
                    </p>
                    <p className="font-body text-sm font-medium text-vinho dark:text-dourado mb-2">
                      {item.subtitle}
                    </p>
                    <p className="font-body text-xs text-grafite/50 dark:text-offwhite/40">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Linha do Tempo */}
      <section aria-labelledby="timeline-heading" className="section-padding bg-white dark:bg-grafite-light">
        <div className="container-site">
          <div className="max-w-xl mb-14">
            <Reveal>
              <span className="section-label block mb-4">Trajetória</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="timeline-heading" className="section-heading">
                Linha do tempo profissional
              </h2>
            </Reveal>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-color)]" aria-hidden="true" />

            <ol className="space-y-12">
              {timeline.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <li className={`relative flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} pl-12 md:pl-0`}>
                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-2 h-2 rounded-full bg-dourado -translate-x-1/2 mt-1.5" aria-hidden="true" />

                    <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <span className="font-body text-xs tracking-[0.15em] uppercase text-dourado block mb-2">
                        {item.period}
                      </span>
                      <h3 className="font-heading text-xl font-semibold text-grafite dark:text-offwhite mb-3">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}

