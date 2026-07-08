import type { Metadata } from 'next'
import Breadcrumb from '@/components/ui/Breadcrumb'
import ContatoSection from '@/components/home/ContatoSection'
import Reveal from '@/components/ui/Reveal'

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Entre em contato com a Dra. Advogada Responsável para agendamento de consulta jurídica. Atendimento em sua região.',
  alternates: { canonical: 'https://www.exemplo-advocacia.com.br/contato' },
}

export default function ContatoPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-grafite" aria-label="Cabeçalho">
        <div className="container-site">
          <Breadcrumb items={[{ label: 'Contato' }]} light />
          <div className="mt-8 max-w-xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">Fale conosco</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-lg text-white font-semibold">
                Contato
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-white/60 mt-4 leading-relaxed">
                Para dúvidas jurídicas ou agendamento de consulta, utilize os canais abaixo.
                O atendimento é realizado com discrição e atenção.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ContatoSection />

      {/* Mapa placeholder */}
      <section aria-label="Localização" className="bg-white dark:bg-grafite-light">
        <div className="container-site py-0">
          <div className="aspect-[21/6] bg-grafite/10 dark:bg-grafite flex items-center justify-center">
            <p className="font-body text-sm text-grafite/30 dark:text-offwhite/20 tracking-wider uppercase">
              Mapa — sua região, SP
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

