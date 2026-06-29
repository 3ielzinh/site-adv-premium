import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { formatDate } from '@/lib/utils'

// Artigos de exemplo — substituir pelo sistema de MDX real
const artigos = [
  {
    slug: 'habeas-corpus-instrumento-de-garantia',
    title: 'Habeas Corpus: instrumento essencial de garantia da liberdade',
    excerpt: 'O habeas corpus é um dos remédios constitucionais mais relevantes do ordenamento jurídico brasileiro, utilizado para proteger a liberdade de locomoção...',
    category: 'Garantias Fundamentais',
    date: '2024-07-10',
    readingTime: '6 min',
  },
  {
    slug: 'investigacao-defensiva-como-funciona',
    title: 'Investigação Defensiva: como a defesa pode produzir suas próprias provas',
    excerpt: 'A investigação defensiva é um instrumento que permite ao advogado atuar proativamente na fase pré-processual, reunindo elementos que fundamentarão a defesa...',
    category: 'Direito Processual Penal',
    date: '2024-06-20',
    readingTime: '8 min',
  },
  {
    slug: 'execucao-penal-direitos-do-preso',
    title: 'Execução Penal: os direitos do condenado e o papel da defesa',
    excerpt: 'A fase de execução da pena é frequentemente negligenciada, mas é nela que muitos direitos do condenado precisam ser garantidos e acompanhados de perto...',
    category: 'Execução Penal',
    date: '2024-05-15',
    readingTime: '7 min',
  },
]

export default function PublicacoesRecentes() {
  return (
    <section
      aria-labelledby="publicacoes-heading"
      className="section-padding bg-white dark:bg-grafite-light"
    >
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <Reveal>
              <span className="section-label block mb-4">Publicações</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="publicacoes-heading" className="section-heading">
                Artigos e conteúdo jurídico
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link
              href="/publicacoes"
              className="inline-flex items-center gap-2 font-body text-sm text-dourado hover:text-vinho dark:hover:text-dourado/80 transition-colors focus-ring shrink-0"
            >
              Ver todos os artigos
              <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artigos.map((artigo, i) => (
            <Reveal key={artigo.slug} delay={i * 0.1}>
              <article className="group flex flex-col h-full">
                {/* Imagem destaque placeholder */}
                <div className="aspect-[16/9] bg-offwhite dark:bg-grafite mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-vinho/10 to-transparent" aria-hidden="true" />
                  <div className="absolute top-4 left-4">
                    <span className="font-body text-[10px] tracking-[0.2em] uppercase text-white bg-vinho px-3 py-1">
                      {artigo.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1">
                  {/* Meta */}
                  <div className="flex items-center gap-4 mb-3" aria-label="Informações do artigo">
                    <time
                      dateTime={artigo.date}
                      className="flex items-center gap-1.5 font-body text-xs text-grafite/40 dark:text-offwhite/40"
                    >
                      <Calendar size={11} aria-hidden="true" />
                      {formatDate(artigo.date)}
                    </time>
                    <span className="flex items-center gap-1.5 font-body text-xs text-grafite/40 dark:text-offwhite/40">
                      <Clock size={11} aria-hidden="true" />
                      {artigo.readingTime} de leitura
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-grafite dark:text-offwhite mb-3 group-hover:text-vinho dark:group-hover:text-dourado transition-colors">
                    <Link href={`/publicacoes/${artigo.slug}`} className="focus-ring">
                      {artigo.title}
                    </Link>
                  </h3>

                  <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 leading-relaxed line-clamp-3 flex-1 mb-5">
                    {artigo.excerpt}
                  </p>

                  <Link
                    href={`/publicacoes/${artigo.slug}`}
                    className="inline-flex items-center gap-2 font-body text-xs tracking-[0.12em] uppercase text-dourado hover:text-vinho dark:hover:text-dourado/80 transition-colors focus-ring mt-auto"
                  >
                    Continuar lendo
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
