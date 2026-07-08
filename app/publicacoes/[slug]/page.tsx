import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import Reveal from '@/components/ui/Reveal'
import { Calendar, Clock, ArrowLeft, Tag, Share2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'

// Em produção, substituir por leitura dos arquivos MDX
const artigos: Record<string, {
  title: string
  excerpt: string
  category: string
  tags: string[]
  date: string
  readingTime: string
  content: string
}> = {
  'habeas-corpus-instrumento-de-garantia': {
    title: 'Habeas Corpus: instrumento essencial de garantia da liberdade',
    excerpt: 'O habeas corpus é um dos remédios constitucionais mais relevantes do ordenamento jurídico brasileiro. Conheça sua aplicação e importância na prática criminal.',
    category: 'Garantias Fundamentais',
    tags: ['Habeas Corpus', 'Liberdade', 'Processo Penal'],
    date: '2024-07-10',
    readingTime: '6 min',
    content: `
O habeas corpus é um dos mais importantes remédios constitucionais do ordenamento jurídico brasileiro, previsto no artigo 5º, inciso LXVIII, da Constituição Federal de 1988. Sua função é proteger a liberdade de locomoção contra coação ilegal ou abusiva.

## O que é o Habeas Corpus?

O habeas corpus — expressão latina que significa "tenha o corpo" — é a ação constitucional que visa proteger a liberdade física da pessoa. Pode ser impetrado preventivamente (salvo-conduto) ou repressivamente, após a ocorrência da prisão ilegal.

## Quando é cabível?

O habeas corpus é cabível em diversas situações, entre elas:

- Prisão preventiva decretada sem os pressupostos legais;
- Prisão em flagrante com irregularidades formais;
- Excesso de prazo para encerramento da instrução criminal;
- Constrangimento ilegal decorrente de decisão judicial;
- Ameaça à liberdade de locomoção por ato de autoridade pública.

## Quem pode impetrar?

Qualquer pessoa pode impetrar habeas corpus em favor próprio ou de terceiro, inclusive sem ser advogado. Entretanto, a assistência técnica especializada é fundamental para a eficácia do pedido, especialmente em casos de maior complexidade.

## Conclusão

O habeas corpus é instrumento indispensável na defesa criminal. Sua utilização correta e tempestiva pode ser determinante para preservar a liberdade de uma pessoa em situação de ilegalidade.
    `.trim(),
  },
  'investigacao-defensiva-como-funciona': {
    title: 'Investigação Defensiva: como a defesa pode produzir suas próprias provas',
    excerpt: 'A investigação defensiva permite ao advogado atuar proativamente na fase pré-processual.',
    category: 'Direito Processual Penal',
    tags: ['Investigação Defensiva', 'Produção de Provas'],
    date: '2024-06-20',
    readingTime: '8 min',
    content: `
A investigação defensiva é um instrumento processual que permite ao advogado, no interesse do cliente, realizar diligências próprias com o objetivo de coletar provas favoráveis à defesa, independentemente do que é produzido pelo Estado no inquérito policial.

## Fundamento jurídico

O direito à investigação defensiva decorre do contraditório, da ampla defesa e do devido processo legal. O Estatuto da OAB (Lei 8.906/1994) e o Código de Processo Penal garantem ao advogado o direito de realizar essas diligências.

## O que pode ser feito na investigação defensiva?

- Coleta de depoimentos voluntários de testemunhas;
- Requisição de documentos a órgãos públicos e privados;
- Contratação de peritos para análises técnicas independentes;
- Realização de reconstituições e visitas ao local dos fatos;
- Solicitação de informações a instituições financeiras.

## Importância para a defesa

A investigação defensiva é especialmente relevante em casos nos quais a investigação oficial é deficiente ou tendenciosa. Ao reunir provas favoráveis de forma autônoma, o advogado amplia as possibilidades de defesa e equilibra o processo penal.
    `.trim(),
  },
  'execucao-penal-direitos-do-preso': {
    title: 'Execução Penal: os direitos do condenado e o papel da defesa',
    excerpt: 'A fase de execução da pena é frequentemente negligenciada, mas é nela que muitos direitos do condenado precisam ser garantidos.',
    category: 'Execução Penal',
    tags: ['Execução Penal', 'LEP', 'Direitos do Condenado'],
    date: '2024-05-15',
    readingTime: '7 min',
    content: `
A Lei de Execução Penal (Lei 7.210/1984) estabelece os direitos e deveres do condenado durante o cumprimento da pena. O acompanhamento jurídico nessa fase é fundamental para garantir que esses direitos sejam efetivamente respeitados.

## Principais direitos na execução penal

A LEP assegura ao condenado, entre outros direitos:

- Alimentação, vestuário e alojamento adequados;
- Trabalho e remuneração;
- Assistência jurídica, educacional, social e religiosa;
- Proteção contra qualquer forma de sensacionalismo;
- Entrevista pessoal e reservada com o advogado;
- Igualdade de tratamento, salvo quanto às exigências da execução da pena.

## Progressão de regime

A progressão de regime permite ao condenado cumprir a pena em regime menos rigoroso ao longo do tempo, desde que atendidos os requisitos legais. O advogado tem papel fundamental no acompanhamento desse processo e nos pedidos tempestivos.

## Remição de pena

A remição permite reduzir o tempo de cumprimento da pena mediante trabalho ou estudo, incentivando a ressocialização. O acompanhamento jurídico garante que as horas trabalhadas ou estudadas sejam corretamente computadas.
    `.trim(),
  },
}

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return Object.keys(artigos).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const artigo = artigos[params.slug]
  if (!artigo) return {}
  return {
    title: artigo.title,
    description: artigo.excerpt,
    openGraph: {
      title: artigo.title,
      description: artigo.excerpt,
      type: 'article',
      publishedTime: artigo.date,
      authors: ['Dra. Advogada Responsável'],
      tags: artigo.tags,
    },
    alternates: { canonical: `https://www.exemplo-advocacia.com.br/publicacoes/${params.slug}` },
  }
}

export default function ArtigoPage({ params }: Props) {
  const artigo = artigos[params.slug]
  if (!artigo) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: artigo.title,
    description: artigo.excerpt,
    datePublished: artigo.date,
    author: {
      '@type': 'Person',
      name: 'Dra. Advogada Responsável',
      url: 'https://www.exemplo-advocacia.com.br/a-advogada',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Advogada Responsável Advocacia Criminal',
      url: 'https://www.exemplo-advocacia.com.br',
    },
    keywords: artigo.tags.join(', '),
    url: `https://www.exemplo-advocacia.com.br/publicacoes/${params.slug}`,
  }

  // Renderização simples do conteúdo markdown (sem mdx-remote para evitar complexidade de build)
  const paragraphs = artigo.content.split('\n\n').filter(Boolean)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* Header */}
      <section className="pt-32 pb-12 bg-grafite" aria-label="Cabeçalho do artigo">
        <div className="container-site">
          <Breadcrumb
            items={[
              { label: 'Publicações', href: '/publicacoes' },
              { label: artigo.title },
            ]}
            light
          />
          <div className="mt-8 max-w-3xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">{artigo.category}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-md text-white font-semibold leading-tight">
                {artigo.title}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-5 mt-5">
                <span className="font-body text-sm text-white/60">Dra. Advogada Responsável</span>
                <time dateTime={artigo.date} className="flex items-center gap-1.5 font-body text-xs text-white/40">
                  <Calendar size={11} aria-hidden="true" />
                  {formatDate(artigo.date)}
                </time>
                <span className="flex items-center gap-1.5 font-body text-xs text-white/40">
                  <Clock size={11} aria-hidden="true" />
                  {artigo.readingTime} de leitura
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <article aria-label="Conteúdo do artigo" className="section-padding bg-white dark:bg-grafite-light">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start">
            {/* Texto */}
            <div className="max-w-prose">
              <Reveal>
                <p className="font-body text-lg text-grafite/70 dark:text-offwhite/60 leading-relaxed mb-8 italic">
                  {artigo.excerpt}
                </p>
              </Reveal>

              <div className="prose-content">
                {paragraphs.map((block, i) => {
                  if (block.startsWith('## ')) {
                    return (
                      <Reveal key={i} delay={0.05}>
                        <h2 className="font-heading text-2xl font-semibold text-grafite dark:text-offwhite mt-10 mb-4">
                          {block.replace('## ', '')}
                        </h2>
                      </Reveal>
                    )
                  }
                  if (block.startsWith('- ')) {
                    const items = block.split('\n').filter(l => l.startsWith('- '))
                    return (
                      <Reveal key={i} delay={0.05}>
                        <ul className="space-y-2 mb-6" role="list">
                          {items.map((item, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-dourado shrink-0" aria-hidden="true" />
                              <span className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed">
                                {item.replace('- ', '')}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                    )
                  }
                  return (
                    <Reveal key={i} delay={0.05}>
                      <p className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed mb-5">
                        {block}
                      </p>
                    </Reveal>
                  )
                })}
              </div>

              {/* Tags */}
              <Reveal delay={0.1}>
                <div className="mt-10 pt-8 border-t border-[var(--border-color)] flex flex-wrap gap-2" aria-label="Tags">
                  {artigo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 font-body text-xs text-grafite/40 dark:text-offwhite/30 border border-[var(--border-color)] px-3 py-1.5"
                    >
                      <Tag size={10} aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Nav */}
              <Reveal delay={0.15}>
                <div className="mt-10 flex items-center justify-between">
                  <Link
                    href="/publicacoes"
                    className="inline-flex items-center gap-2 font-body text-sm text-grafite/50 dark:text-offwhite/40 hover:text-vinho dark:hover:text-dourado transition-colors focus-ring"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    Voltar às publicações
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside aria-label="Informações complementares" className="space-y-6 sticky top-28">
              <Reveal delay={0.2}>
                <div className="bg-offwhite dark:bg-grafite p-6 border border-[var(--border-color)]">
                  <p className="font-body text-xs tracking-[0.15em] uppercase text-grafite/40 dark:text-offwhite/40 mb-4">
                    Autora
                  </p>
                  <p className="font-heading text-lg font-semibold text-grafite dark:text-offwhite mb-1">
                    Dra. Advogada Responsável
                  </p>
                  <p className="font-body text-xs text-grafite/50 dark:text-offwhite/40 mb-4">
                    Advogada Criminalista · OAB/UF 000.000
                  </p>
                  <Link
                    href="/a-advogada"
                    className="font-body text-xs tracking-[0.12em] uppercase text-dourado hover:text-vinho transition-colors focus-ring"
                  >
                    Ver perfil →
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="bg-vinho p-6 text-white">
                  <p className="font-heading text-lg font-light mb-3">
                    Dúvidas jurídicas?
                  </p>
                  <p className="font-body text-xs text-white/70 leading-relaxed mb-5">
                    Agende uma consulta com a Dra. Advogada Responsável.
                  </p>
                  <Link href="/contato" className="btn-secondary w-full justify-center text-xs">
                    Entrar em contato
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </article>
    </>
  )
}

