import Reveal from '@/components/ui/Reveal'
import { Target, UserCheck, BookOpen } from 'lucide-react'

const diferenciais = [
  {
    icon: Target,
    title: 'Atuação Estratégica',
    description:
      'Cada caso é analisado em sua individualidade. A construção da defesa é fundamentada em estudo técnico aprofundado, com atenção às nuances jurídicas e fáticas de cada situação.',
  },
  {
    icon: UserCheck,
    title: 'Atendimento Personalizado',
    description:
      'O relacionamento com o cliente é tratado com discrição, atenção e respeito. A comunicação é clara e o cliente é mantido informado sobre todas as etapas do processo.',
  },
  {
    icon: BookOpen,
    title: 'Experiência Institucional',
    description:
      'A experiência junto à OAB/UF agrega visão sistêmica do Direito e profundo conhecimento das instâncias jurídicas e dos mecanismos de garantia de direitos.',
  },
]

export default function Diferenciais() {
  return (
    <section
      aria-labelledby="diferenciais-heading"
      className="section-padding bg-offwhite dark:bg-grafite"
    >
      <div className="container-site">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <span className="section-label block mb-4">Diferenciais</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="diferenciais-heading" className="section-heading mb-4">
              Por que contar com nossa assessoria
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="gold-line mx-auto" aria-hidden="true" />
          </Reveal>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {diferenciais.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={i * 0.1}>
                <article className="group p-10 bg-white dark:bg-grafite-light border border-[var(--border-color)] hover:border-dourado/40 transition-all duration-300">
                  <div className="w-12 h-12 border border-dourado/30 flex items-center justify-center mb-8 group-hover:bg-vinho group-hover:border-vinho transition-all duration-300">
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-dourado group-hover:text-white transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-grafite dark:text-offwhite mb-4">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

