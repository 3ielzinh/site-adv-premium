import type { Metadata } from 'next'
import Reveal from '@/components/ui/Reveal'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { GraduationCap, BookOpen, Mic2, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Trajetória Acadêmica',
  description:
    'Formação acadêmica, especializações, congressos e participações institucionais da Dra. Advogada Responsável.',
  alternates: { canonical: 'https://www.exemplo-advocacia.com.br/trajetoria-academica' },
}

const formacao = [
  {
    icon: GraduationCap,
    type: 'Graduação',
    title: 'Direito',
    institution: 'A confirmar com a cliente',
    period: 'A confirmar',
  },
  {
    icon: BookOpen,
    type: 'Especialização',
    title: 'Direito Penal e Processo Penal',
    institution: 'A confirmar com a cliente',
    period: 'A confirmar',
  },
]

const congressos = [
  {
    title: 'Participações em congressos e eventos jurídicos a confirmar com a cliente.',
    institution: '',
    year: '',
  },
]

const palestras = [
  {
    title: 'Histórico de palestras e conferências a confirmar com a cliente.',
    event: '',
    year: '',
  },
]

const certificados = [
  {
    title: 'Certificados e cursos de aperfeiçoamento a confirmar com a cliente.',
    institution: '',
    year: '',
  },
]

export default function TrajetoriaAcademicaPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-grafite" aria-label="Cabeçalho">
        <div className="container-site">
          <Breadcrumb items={[{ label: 'Trajetória Acadêmica' }]} light />
          <div className="mt-8 max-w-2xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">Formação &amp; Trajetória</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-lg text-white font-semibold leading-tight">
                Trajetória Acadêmica
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-white/60 mt-4 leading-relaxed max-w-xl">
                Formação contínua e comprometimento com o aperfeiçoamento técnico na área do Direito Criminal.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Formação */}
      <section aria-labelledby="formacao-heading" className="section-padding bg-white dark:bg-grafite-light">
        <div className="container-site">
          <Reveal>
            <span className="section-label block mb-4">Formação Acadêmica</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="formacao-heading" className="section-heading mb-12">
              Formação e especializações
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--border-color)]">
            {formacao.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="bg-white dark:bg-grafite-light p-10">
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 border border-dourado/30 flex items-center justify-center shrink-0">
                        <Icon size={20} strokeWidth={1.5} className="text-dourado" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-body text-xs tracking-[0.15em] uppercase text-dourado block mb-1">
                          {item.type}
                        </span>
                        <h3 className="font-heading text-xl font-semibold text-grafite dark:text-offwhite mb-1">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50">
                          {item.institution}
                        </p>
                        {item.period && (
                          <p className="font-body text-xs text-grafite/40 dark:text-offwhite/30 mt-1">
                            {item.period}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certificados */}
      <section aria-labelledby="certificados-heading" className="section-padding bg-offwhite dark:bg-grafite">
        <div className="container-site">
          <Reveal>
            <span className="section-label block mb-4">Cursos e Certificações</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="certificados-heading" className="section-heading mb-12">
              Cursos e certificados
            </h2>
          </Reveal>
          <div className="space-y-px">
            {certificados.map((item, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="bg-white dark:bg-grafite-light px-8 py-6 flex items-start gap-5">
                  <Award size={18} strokeWidth={1.5} className="text-dourado shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-base text-grafite dark:text-offwhite">{item.title}</p>
                    {item.institution && (
                      <p className="font-body text-sm text-grafite/50 dark:text-offwhite/40 mt-0.5">{item.institution}</p>
                    )}
                  </div>
                  {item.year && (
                    <span className="ml-auto font-body text-xs text-grafite/30 dark:text-offwhite/30 shrink-0">
                      {item.year}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Congressos */}
      <section aria-labelledby="congressos-heading" className="section-padding bg-white dark:bg-grafite-light">
        <div className="container-site">
          <Reveal>
            <span className="section-label block mb-4">Participações</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="congressos-heading" className="section-heading mb-12">
              Congressos e eventos jurídicos
            </h2>
          </Reveal>
          <div className="space-y-px">
            {congressos.map((item, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="bg-offwhite dark:bg-grafite px-8 py-6 flex items-start gap-5">
                  <BookOpen size={18} strokeWidth={1.5} className="text-dourado shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-base text-grafite dark:text-offwhite">{item.title}</p>
                    {item.institution && (
                      <p className="font-body text-sm text-grafite/50 dark:text-offwhite/40 mt-0.5">{item.institution}</p>
                    )}
                  </div>
                  {item.year && (
                    <span className="ml-auto font-body text-xs text-grafite/30 dark:text-offwhite/30 shrink-0">
                      {item.year}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Palestras */}
      <section aria-labelledby="palestras-heading" className="section-padding bg-offwhite dark:bg-grafite">
        <div className="container-site">
          <Reveal>
            <span className="section-label block mb-4">Comunicação Científica</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="palestras-heading" className="section-heading mb-12">
              Palestras e conferências
            </h2>
          </Reveal>
          <div className="space-y-px">
            {palestras.map((item, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="bg-white dark:bg-grafite-light px-8 py-6 flex items-start gap-5">
                  <Mic2 size={18} strokeWidth={1.5} className="text-dourado shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-base text-grafite dark:text-offwhite">{item.title}</p>
                    {item.event && (
                      <p className="font-body text-sm text-grafite/50 dark:text-offwhite/40 mt-0.5">{item.event}</p>
                    )}
                  </div>
                  {item.year && (
                    <span className="ml-auto font-body text-xs text-grafite/30 dark:text-offwhite/30 shrink-0">
                      {item.year}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

