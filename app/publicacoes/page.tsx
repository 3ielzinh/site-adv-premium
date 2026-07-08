import type { Metadata } from 'next'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Publicações',
  description:
    'Artigos jurídicos sobre Direito Criminal, Processo Penal e garantias fundamentais, de autoria da Dra. Advogada Responsável.',
  alternates: { canonical: 'https://www.exemplo-advocacia.com.br/publicacoes' },
}

// Artigos de exemplo — em produção serão buscados via MDX/CMS
const artigos = [
  {
    slug: 'habeas-corpus-instrumento-de-garantia',
    title: 'Habeas Corpus: instrumento essencial de garantia da liberdade',
    excerpt: 'O habeas corpus é um dos remédios constitucionais mais relevantes do ordenamento jurídico brasileiro. Conheça sua aplicação e importância na prática criminal.',
    category: 'Garantias Fundamentais',
    tags: ['Habeas Corpus', 'Liberdade', 'Processo Penal'],
    date: '2024-07-10',
    readingTime: '6 min',
  },
  {
    slug: 'investigacao-defensiva-como-funciona',
    title: 'Investigação Defensiva: como a defesa pode produzir suas próprias provas',
    excerpt: 'A investigação defensiva é um instrumento que permite ao advogado atuar proativamente na fase pré-processual, reunindo elementos que fundamentarão a defesa.',
    category: 'Direito Processual Penal',
    tags: ['Investigação Defensiva', 'Produção de Provas'],
    date: '2024-06-20',
    readingTime: '8 min',
  },
  {
    slug: 'execucao-penal-direitos-do-preso',
    title: 'Execução Penal: os direitos do condenado e o papel da defesa',
    excerpt: 'A fase de execução da pena é frequentemente negligenciada, mas é nela que muitos direitos do condenado precisam ser garantidos e acompanhados de perto.',
    category: 'Execução Penal',
    tags: ['Execução Penal', 'LEP', 'Direitos do Condenado'],
    date: '2024-05-15',
    readingTime: '7 min',
  },
]

const categorias = [
  'Garantias Fundamentais',
  'Direito Processual Penal',
  'Execução Penal',
  'Direito Penal',
  'Crimes Financeiros',
]

export default function PublicacoesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-grafite" aria-label="Cabeçalho">
        <div className="container-site">
          <Breadcrumb items={[{ label: 'Publicações' }]} light />
          <div className="mt-8 max-w-2xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">Blog Jurídico</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-lg text-white font-semibold">
                Publicações
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-white/60 mt-4 leading-relaxed max-w-xl">
                Artigos e análises sobre Direito Criminal, processo penal e garantias fundamentais.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Content */}
      <section aria-label="Lista de artigos" className="section-padding bg-offwhite dark:bg-grafite">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start">
            {/* Artigos */}
            <div className="space-y-8">
              {artigos.map((artigo, i) => (
                <Reveal key={artigo.slug} delay={i * 0.08}>
                  <article className="group bg-white dark:bg-grafite-light border border-[var(--border-color)] hover:border-dourado/30 transition-all duration-300">
                    {/* Imagem placeholder */}
                    <div className="aspect-[16/7] bg-grafite/5 dark:bg-grafite relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-vinho/5 to-transparent" aria-hidden="true" />
                      <div className="absolute top-4 left-4">
                        <span className="font-body text-[10px] tracking-[0.2em] uppercase text-white bg-vinho px-3 py-1">
                          {artigo.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-8">
                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mb-4">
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

                      <h2 className="font-heading text-2xl font-semibold text-grafite dark:text-offwhite group-hover:text-vinho dark:group-hover:text-dourado transition-colors mb-3">
                        <Link href={`/publicacoes/${artigo.slug}`} className="focus-ring">
                          {artigo.title}
                        </Link>
                      </h2>

                      <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 leading-relaxed mb-5">
                        {artigo.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6" aria-label="Tags do artigo">
                        {artigo.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 font-body text-[10px] tracking-[0.1em] uppercase text-grafite/40 dark:text-offwhite/30 border border-[var(--border-color)] px-2 py-1"
                          >
                            <Tag size={9} aria-hidden="true" />
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/publicacoes/${artigo.slug}`}
                        className="inline-flex items-center gap-2 font-body text-xs tracking-[0.12em] uppercase text-dourado hover:text-vinho dark:hover:text-dourado/80 transition-colors focus-ring"
                        aria-label={`Ler artigo completo: ${artigo.title}`}
                      >
                        Ler artigo completo
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Sidebar */}
            <aside aria-label="Filtros e informações" className="space-y-6">
              <Reveal delay={0.2}>
                <div className="bg-white dark:bg-grafite-light border border-[var(--border-color)] p-6">
                  <h3 className="font-body text-xs tracking-[0.2em] uppercase text-dourado mb-5">
                    Categorias
                  </h3>
                  <ul className="space-y-2">
                    {categorias.map((cat) => (
                      <li key={cat}>
                        <button
                          type="button"
                          className="font-body text-sm text-grafite/60 dark:text-offwhite/50 hover:text-vinho dark:hover:text-dourado transition-colors text-left focus-ring w-full"
                        >
                          {cat}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="bg-vinho p-6 text-white">
                  <p className="font-heading text-xl font-light mb-3">
                    Precisa de orientação?
                  </p>
                  <p className="font-body text-xs text-white/70 leading-relaxed mb-5">
                    Entre em contato para agendar uma consulta.
                  </p>
                  <Link href="/contato" className="btn-secondary w-full justify-center text-xs">
                    Falar com a Dra. Advogada
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

