import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { MessageCircle, ChevronDown } from 'lucide-react'

interface AreaData {
  title: string
  subtitle: string
  description: string
  intro: string
  como_funciona: string[]
  faq: { question: string; answer: string }[]
  artigos_relacionados: { slug: string; title: string }[]
  schema_keywords: string[]
}

const areas: Record<string, AreaData> = {
  'habeas-corpus': {
    title: 'Habeas Corpus',
    subtitle: 'Garantia constitucional da liberdade de locomoção',
    description: 'O habeas corpus é o instrumento jurídico utilizado para proteger a liberdade de locomoção contra prisões ilegais, abusivas ou desproporcionais.',
    intro: 'O habeas corpus é um dos mais relevantes remédios constitucionais do ordenamento jurídico brasileiro, previsto no art. 5º, LXVIII, da Constituição Federal. É o instrumento adequado para contestar prisões ilegais, arbitrárias ou desproporcionais, e pode ser impetrado em qualquer fase do processo penal.',
    como_funciona: [
      'Análise detalhada do caso e das circunstâncias da prisão ou ameaça de prisão.',
      'Identificação dos fundamentos jurídicos para o pedido de habeas corpus.',
      'Elaboração da petição com embasamento técnico e jurisprudencial sólido.',
      'Distribuição ao Tribunal competente com pedido liminar, quando necessário.',
      'Acompanhamento do julgamento e, se necessário, interposição de recursos.',
    ],
    faq: [
      {
        question: 'Quando é cabível o habeas corpus?',
        answer: 'O habeas corpus é cabível sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder. Abrange prisões preventivas ilegais, prisões em flagrante irregulares, excesso de prazo, entre outras hipóteses.',
      },
      {
        question: 'Qual é o prazo para impetrar o habeas corpus?',
        answer: 'Não há prazo para impetração do habeas corpus. Pode ser utilizado a qualquer tempo, enquanto perdurar a ilegalidade ou ameaça à liberdade.',
      },
      {
        question: 'O habeas corpus pode ser utilizado preventivamente?',
        answer: 'Sim. O habeas corpus preventivo — também chamado salvo-conduto — é impetrado quando há fundado receio de prisão ilegal iminente, antes que esta se concretize.',
      },
      {
        question: 'Quem pode impetrar o habeas corpus?',
        answer: 'Qualquer pessoa pode impetrar habeas corpus em favor próprio ou alheio. O familiar ou qualquer interessado pode tomar essa iniciativa, mesmo sem ser advogado, embora a assistência técnica especializada seja fundamental para o sucesso do pedido.',
      },
    ],
    artigos_relacionados: [
      { slug: 'habeas-corpus-instrumento-de-garantia', title: 'Habeas Corpus: instrumento essencial de garantia da liberdade' },
    ],
    schema_keywords: ['Habeas Corpus', 'Liberdade', 'Prisão Ilegal', 'Direito Penal', 'Garantias Constitucionais'],
  },
  'execucao-penal': {
    title: 'Execução Penal',
    subtitle: 'Acompanhamento jurídico na fase de cumprimento da pena',
    description: 'Acompanhamento técnico de condenados na fase de execução da pena, garantindo progressão de regime, direitos e demais benefícios previstos em lei.',
    intro: 'A fase de execução penal é frequentemente negligenciada, mas é nela que muitos direitos fundamentais do condenado precisam ser ativamente garantidos. A Lei de Execução Penal (LEP) assegura uma série de direitos que dependem de acompanhamento jurídico para serem efetivados.',
    como_funciona: [
      'Análise do processo de execução e verificação das condições de cumprimento.',
      'Pedido de progressão de regime no momento adequado, com a documentação necessária.',
      'Requerimento de livramento condicional, quando preenchidos os requisitos legais.',
      'Acompanhamento de benefícios como saída temporária, remição de pena e indulto.',
      'Defesa em procedimentos disciplinares e incidentes de execução.',
    ],
    faq: [
      {
        question: 'Quando é possível pedir a progressão de regime?',
        answer: 'A progressão de regime depende do cumprimento de fração da pena (que varia conforme a natureza do crime) e do atendimento ao requisito subjetivo — bom comportamento carcerário. O advogado pode orientar sobre o momento correto para realizar o pedido.',
      },
      {
        question: 'O que é remição de pena?',
        answer: 'A remição é o instituto que permite ao condenado reduzir o tempo de cumprimento da pena mediante trabalho ou estudo. A cada três dias trabalhados ou a cada 12 horas de frequência escolar, é remido um dia de pena.',
      },
      {
        question: 'Como funciona o livramento condicional?',
        answer: 'O livramento condicional é benefício concedido a condenados que cumpriram parte da pena e atendem aos requisitos legais, permitindo que o restante seja cumprido em liberdade, com condições impostas pelo juízo da execução.',
      },
    ],
    artigos_relacionados: [
      { slug: 'execucao-penal-direitos-do-preso', title: 'Execução Penal: os direitos do condenado e o papel da defesa' },
    ],
    schema_keywords: ['Execução Penal', 'Progressão de Regime', 'Livramento Condicional', 'LEP', 'Remição de Pena'],
  },
  'investigacao-defensiva': {
    title: 'Investigação Defensiva',
    subtitle: 'Atuação proativa na produção de provas pela defesa',
    description: 'A investigação defensiva permite ao advogado atuar proativamente na fase pré-processual, reunindo elementos que fundamentarão uma defesa sólida.',
    intro: 'A investigação defensiva é um instrumento reconhecido pelo ordenamento jurídico brasileiro que permite ao advogado — em favor do cliente — realizar diligências investigativas, colher depoimentos, requerer perícias e reunir elementos de prova favoráveis à defesa, sem depender exclusivamente da investigação conduzida pelo Estado.',
    como_funciona: [
      'Análise das circunstâncias do caso e identificação de pontos favoráveis à defesa.',
      'Coleta de depoimentos de testemunhas com assistência técnica especializada.',
      'Requisição de documentos, laudos e informações junto a órgãos públicos e privados.',
      'Contratação de peritos para realização de análises técnicas independentes.',
      'Organização e apresentação dos elementos coletados ao processo penal.',
    ],
    faq: [
      {
        question: 'O advogado pode conduzir uma investigação independente?',
        answer: 'Sim. O Estatuto da OAB e o Código de Processo Penal garantem ao advogado o direito de realizar diligências investigativas em favor do cliente, como coleta de depoimentos, requisição de documentos e contratação de peritos.',
      },
      {
        question: 'Quando a investigação defensiva é recomendada?',
        answer: 'A investigação defensiva é especialmente útil nos casos em que há risco de indiciamento, quando o inquérito policial está em curso, ou quando a defesa identifica a necessidade de produzir provas que a investigação oficial não coletou ou não coletaria.',
      },
      {
        question: 'Os elementos coletados pela defesa têm valor probatório?',
        answer: 'Sim. Os elementos obtidos na investigação defensiva podem ser apresentados ao processo e valorados pelo juiz como prova. A forma de coleta deve observar as garantias legais para assegurar sua admissibilidade.',
      },
    ],
    artigos_relacionados: [
      { slug: 'investigacao-defensiva-como-funciona', title: 'Investigação Defensiva: como a defesa pode produzir suas próprias provas' },
    ],
    schema_keywords: ['Investigação Defensiva', 'Produção de Provas', 'Fase Pré-Processual', 'Direito Processual Penal'],
  },
  'lavagem-de-capitais': {
    title: 'Lavagem de Capitais',
    subtitle: 'Defesa especializada em crimes financeiros e de lavagem de dinheiro',
    description: 'Atuação técnica em processos de lavagem de capitais, ocultação de bens e crimes correlatos ao sistema financeiro.',
    intro: 'A lavagem de capitais — ou lavagem de dinheiro — é crime que integra o rol dos chamados crimes de "colarinho branco" e frequentemente está associado a outros delitos. A complexidade desses processos exige defesa técnica aprofundada, com conhecimento das particularidades do direito penal econômico.',
    como_funciona: [
      'Análise detalhada da acusação e dos elementos probatórios apresentados.',
      'Revisão da origem dos recursos e identificação de eventuais ilegalidades na investigação.',
      'Elaboração de teses defensivas com base na legislação e jurisprudência especializada.',
      'Acompanhamento de medidas cautelares patrimoniais (bloqueios, sequestros, arrestos).',
      'Defesa em acordos de colaboração e negociação de medidas alternativas à prisão.',
    ],
    faq: [
      {
        question: 'O que configura o crime de lavagem de capitais?',
        answer: 'O crime de lavagem de capitais está previsto na Lei 9.613/1998 e consiste em ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes, direta ou indiretamente, de infração penal.',
      },
      {
        question: 'Quais são as principais penas previstas para lavagem de capitais?',
        answer: 'A pena base é de reclusão de 3 a 10 anos, podendo ser aumentada em função das circunstâncias e da organização criminosa envolvida. Há também previsão de multa e possibilidade de perda dos bens adquiridos com o produto do crime.',
      },
      {
        question: 'É possível contestar o bloqueio de bens em processo de lavagem?',
        answer: 'Sim. As medidas cautelares patrimoniais (arresto, sequestro, bloqueio de bens) podem ser contestadas por meio de impugnação judicial, demonstrando a ausência dos requisitos legais ou a desproporcionalidade da medida.',
      },
    ],
    artigos_relacionados: [],
    schema_keywords: ['Lavagem de Capitais', 'Lavagem de Dinheiro', 'Crime Financeiro', 'Direito Penal Econômico'],
  },
  'crimes-contra-a-vida': {
    title: 'Crimes Contra a Vida',
    subtitle: 'Defesa no Tribunal do Júri com preparo técnico e estratégico',
    description: 'Atuação especializada em crimes contra a vida, com defesa no Tribunal do Júri e preparação estratégica de teses defensivas.',
    intro: 'Os crimes contra a vida — homicídio doloso simples e qualificado, feminicídio, infanticídio, induzimento, instigação ou auxílio ao suicídio — são julgados pelo Tribunal do Júri, um dos procedimentos mais complexos e delicados do processo penal brasileiro.',
    como_funciona: [
      'Análise minuciosa do inquérito policial e dos laudos periciais.',
      'Acompanhamento de todas as fases do processo: da pronúncia ao julgamento.',
      'Elaboração de teses defensivas fundamentadas na lei e na jurisprudência.',
      'Preparação estratégica para o plenário do Júri.',
      'Interposição de recursos em caso de condenação.',
    ],
    faq: [
      {
        question: 'Como funciona o Tribunal do Júri?',
        answer: 'O Tribunal do Júri é composto por 7 jurados leigos sorteados, que decidem sobre a culpabilidade do réu por votação secreta. O advogado de defesa tem papel fundamental na preparação dos quesitos, na seleção dos jurados e nos debates em plenário.',
      },
      {
        question: 'O que é a desclassificação do crime?',
        answer: 'A desclassificação é a tese segundo a qual o crime não foi doloso (intencional), mas culposo (sem intenção), o que retira a competência do Júri e envia o processo para o juiz singular. É uma das principais estratégias defensivas nos casos de crimes contra a vida.',
      },
    ],
    artigos_relacionados: [],
    schema_keywords: ['Crimes Contra a Vida', 'Tribunal do Júri', 'Homicídio', 'Defesa Criminal'],
  },
  'crimes-administracao-publica': {
    title: 'Crimes Contra a Administração Pública',
    subtitle: 'Defesa em delitos funcionais e crimes de colarinho branco',
    description: 'Atuação técnica em crimes como corrupção, peculato, concussão e demais delitos contra a administração pública.',
    intro: 'Os crimes contra a administração pública abrangem uma variedade de condutas que lesam o erário ou violam os deveres inerentes ao cargo público. Incluem corrupção ativa e passiva, peculato, concussão, prevaricação, entre outros delitos previstos no Código Penal e em legislações especiais.',
    como_funciona: [
      'Análise do inquérito policial e dos elementos de prova contra o investigado.',
      'Identificação de irregularidades na fase investigativa que possam ensejar ilicitude das provas.',
      'Elaboração de defesa técnica nas fases de indiciamento, denúncia e instrução processual.',
      'Acompanhamento de acordos de colaboração premiada, quando pertinente.',
      'Representação em Tribunais Superiores em caso de recurso.',
    ],
    faq: [
      {
        question: 'O que diferencia corrupção ativa de corrupção passiva?',
        answer: 'Corrupção passiva é o crime do agente público que solicita ou recebe vantagem indevida. Corrupção ativa é o crime do particular que oferece ou promete essa vantagem ao agente público.',
      },
      {
        question: 'O que é peculato?',
        answer: 'Peculato é o crime pelo qual o funcionário público se apropria de dinheiro, valor ou bem móvel em razão do cargo. O peculato culposo — em que há apenas negligência — tem tratamento jurídico distinto e pode ser extinto pelo ressarcimento do dano.',
      },
    ],
    artigos_relacionados: [],
    schema_keywords: ['Crimes Contra a Administração Pública', 'Corrupção', 'Peculato', 'Direito Penal'],
  },
  'crimes-patrimoniais': {
    title: 'Crimes Patrimoniais',
    subtitle: 'Defesa em crimes contra o patrimônio',
    description: 'Atuação em defesa de acusados de crimes patrimoniais: furto, roubo, estelionato, fraude e outros delitos que lesam o patrimônio.',
    intro: 'Os crimes patrimoniais compõem uma das categorias mais amplas do Direito Penal brasileiro, abrangendo desde o furto simples até os crimes de fraude sofisticados. A análise individualizada de cada caso é fundamental para a construção de uma defesa eficaz.',
    como_funciona: [
      'Análise das circunstâncias fáticas e dos elementos probatórios.',
      'Identificação de causas de atipicidade, excludentes de ilicitude ou de culpabilidade.',
      'Pedido de reconhecimento de figuras privilegiadas, quando aplicáveis.',
      'Defesa nas audiências e elaboração de alegações finais.',
      'Recursos em casos de condenação.',
    ],
    faq: [
      {
        question: 'Qual é a diferença entre furto e roubo?',
        answer: 'O furto é a subtração de bem alheio sem o emprego de violência ou grave ameaça. O roubo se caracteriza pelo emprego de violência ou grave ameaça para subtrair bem alheio. O roubo tem pena significativamente maior.',
      },
      {
        question: 'O que é a aplicação do princípio da insignificância?',
        answer: 'O princípio da insignificância (crime de bagatela) reconhece a atipicidade da conduta quando a lesão ao bem jurídico é tão ínfima que não justifica a intervenção penal. É aplicado com restrições, dependendo do valor subtraído e das condições pessoais do agente.',
      },
    ],
    artigos_relacionados: [],
    schema_keywords: ['Crimes Patrimoniais', 'Furto', 'Roubo', 'Estelionato', 'Defesa Criminal'],
  },
  'organizacao-criminosa': {
    title: 'Crimes de Organização Criminosa',
    subtitle: 'Defesa em casos envolvendo organização criminosa',
    description: 'Defesa técnica especializada em casos de organização criminosa, com atuação desde a fase investigativa.',
    intro: 'A Lei 12.850/2013 define organização criminosa e prevê instrumentos investigativos específicos, como a colaboração premiada, a infiltração de agentes e a captação ambiental. A complexidade desses casos exige defesa técnica altamente especializada.',
    como_funciona: [
      'Análise dos elementos que embasam a imputação de participação em organização criminosa.',
      'Avaliação da legalidade dos meios de prova empregados na investigação.',
      'Acompanhamento de eventuais negociações de colaboração premiada.',
      'Defesa nas fases de inquérito, processo e execução.',
      'Impugnação de medidas cautelares e decisões interlocutórias.',
    ],
    faq: [
      {
        question: 'O que caracteriza uma organização criminosa?',
        answer: 'Segundo a Lei 12.850/2013, organização criminosa é a associação de 4 ou mais pessoas estruturalmente ordenada, com divisão de tarefas, para obter vantagem de qualquer natureza mediante a prática de infrações penais com penas máximas superiores a 4 anos.',
      },
      {
        question: 'O que é colaboração premiada?',
        answer: 'A colaboração premiada é um acordo celebrado entre o Ministério Público e o investigado ou réu, mediante o qual este fornece informações úteis à investigação em troca de benefícios na pena. A análise cuidadosa pelo advogado antes de qualquer negociação é imprescindível.',
      },
    ],
    artigos_relacionados: [],
    schema_keywords: ['Organização Criminosa', 'Colaboração Premiada', 'Lei 12.850/2013', 'Defesa Penal'],
  },
  'consultoria-juridica-criminal': {
    title: 'Consultoria Jurídica Criminal',
    subtitle: 'Orientação preventiva e gestão de riscos penais',
    description: 'Consultoria jurídica criminal para pessoas físicas e empresas, com foco em prevenção, compliance e due diligence penal.',
    intro: 'A consultoria jurídica criminal tem caráter eminentemente preventivo. Diante de um ambiente regulatório cada vez mais complexo, empresas e profissionais necessitam de orientação especializada para identificar e mitigar riscos penais antes que se materializem em investigações ou processos.',
    como_funciona: [
      'Diagnóstico de riscos penais relevantes para a atividade do cliente.',
      'Orientação sobre condutas que podem configurar ilícitos penais.',
      'Análise de contratos, operações e decisões sob a perspectiva do risco penal.',
      'Apoio na estruturação de programas de compliance penal.',
      'Assessoria em due diligence para transações societárias.',
    ],
    faq: [
      {
        question: 'O que é compliance penal?',
        answer: 'Compliance penal é o conjunto de normas, processos e controles internos adotados por uma organização para prevenir a prática de ilícitos penais por seus colaboradores e gestores, reduzindo o risco de responsabilização criminal.',
      },
      {
        question: 'Empresa pode ser responsabilizada criminalmente?',
        answer: 'Em determinados casos sim, como nos crimes ambientais e na Lei Anticorrupção (Lei 12.846/2013). Porém, em regra, a responsabilização penal recai sobre as pessoas físicas que tomaram as decisões. A consultoria preventiva é fundamental para minimizar esses riscos.',
      },
    ],
    artigos_relacionados: [],
    schema_keywords: ['Consultoria Jurídica Criminal', 'Compliance Penal', 'Risco Penal', 'Due Diligence Penal'],
  },
}

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return Object.keys(areas).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = areas[params.slug]
  if (!area) return {}
  return {
    title: area.title,
    description: area.description,
    alternates: { canonical: `https://www.exemplo-advocacia.com.br/atuacao/${params.slug}` },
  }
}

export default function AtuacaoAreaPage({ params }: Props) {
  const area = areas[params.slug]
  if (!area) notFound()

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: area.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Header */}
      <section className="pt-32 pb-16 bg-grafite" aria-label="Cabeçalho">
        <div className="container-site">
          <Breadcrumb
            items={[
              { label: 'Atuação', href: '/atuacao' },
              { label: area.title },
            ]}
            light
          />
          <div className="mt-8 max-w-2xl">
            <Reveal>
              <span className="section-label text-dourado block mb-4">Área de Atuação</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading text-display-lg text-white font-semibold leading-tight">
                {area.title}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-white/60 mt-4 leading-relaxed">
                {area.subtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section aria-labelledby="intro-heading" className="section-padding bg-white dark:bg-grafite-light">
        <div className="container-site max-w-prose mx-auto">
          <Reveal>
            <h2 id="intro-heading" className="sr-only">Introdução</h2>
            <p className="font-body text-lg text-grafite/80 dark:text-offwhite/70 leading-relaxed">
              {area.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Como funciona */}
      <section aria-labelledby="como-heading" className="section-padding bg-offwhite dark:bg-grafite">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <Reveal>
                <span className="section-label block mb-4">Processo de trabalho</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 id="como-heading" className="section-heading mb-8">
                  Como funciona a atuação
                </h2>
              </Reveal>
              <ol className="space-y-6" aria-label="Etapas de atuação">
                {area.como_funciona.map((step, i) => (
                  <Reveal key={i} delay={0.1 + i * 0.07}>
                    <li className="flex items-start gap-5">
                      <span
                        className="shrink-0 w-8 h-8 border border-dourado/40 flex items-center justify-center font-heading text-sm text-dourado"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="font-body text-sm text-grafite/70 dark:text-offwhite/60 leading-relaxed pt-1">
                        {step}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* CTA lateral */}
            <Reveal delay={0.2} direction="right">
              <div className="bg-vinho p-10 text-white">
                <p className="font-heading text-2xl font-light mb-4">
                  Precisa de orientação jurídica?
                </p>
                <div className="gold-line mb-6" aria-hidden="true" />
                <p className="font-body text-sm text-white/70 leading-relaxed mb-8">
                  Entre em contato para uma avaliação do seu caso. O atendimento é realizado
                  com discrição e atenção às particularidades de cada situação.
                </p>
                <Link
                  href="/contato"
                  className="btn-secondary w-full justify-center"
                >
                  Agendar consulta
                </Link>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 border border-white/20 text-white/80 hover:text-white hover:border-white/50 font-body text-xs tracking-[0.12em] uppercase transition-all focus-ring"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {area.faq.length > 0 && (
        <section aria-labelledby="faq-heading" className="section-padding bg-white dark:bg-grafite-light">
          <div className="container-site max-w-3xl mx-auto">
            <Reveal>
              <span className="section-label block mb-4">Dúvidas frequentes</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="faq-heading" className="section-heading mb-12">
                Perguntas frequentes
              </h2>
            </Reveal>
            <dl className="space-y-0 divide-y divide-[var(--border-color)]">
              {area.faq.map((item, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <FaqItem question={item.question} answer={item.answer} />
                </Reveal>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Artigos relacionados */}
      {area.artigos_relacionados.length > 0 && (
        <section aria-labelledby="artigos-heading" className="section-padding-sm bg-offwhite dark:bg-grafite">
          <div className="container-site">
            <Reveal>
              <h2 id="artigos-heading" className="section-heading mb-8">
                Artigos relacionados
              </h2>
            </Reveal>
            <ul className="space-y-3">
              {area.artigos_relacionados.map((artigo) => (
                <li key={artigo.slug}>
                  <Link
                    href={`/publicacoes/${artigo.slug}`}
                    className="font-body text-base text-grafite dark:text-offwhite hover:text-vinho dark:hover:text-dourado transition-colors focus-ring"
                  >
                    → {artigo.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="py-6">
      <dt>
        <h3 className="font-heading text-lg font-semibold text-grafite dark:text-offwhite mb-3">
          {question}
        </h3>
      </dt>
      <dd>
        <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 leading-relaxed">
          {answer}
        </p>
      </dd>
    </div>
  )
}

