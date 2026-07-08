import type { MetadataRoute } from 'next'

const BASE_URL = 'https://www.exemplo-advocacia.com.br'

const atuacaoSlugs = [
  'organizacao-criminosa',
  'lavagem-de-capitais',
  'crimes-administracao-publica',
  'crimes-contra-a-vida',
  'crimes-patrimoniais',
  'habeas-corpus',
  'execucao-penal',
  'investigacao-defensiva',
  'consultoria-juridica-criminal',
]

const artigosSlugs = [
  'habeas-corpus-instrumento-de-garantia',
  'investigacao-defensiva-como-funciona',
  'execucao-penal-direitos-do-preso',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${BASE_URL}/a-advogada`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/atuacao`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/trajetoria-academica`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/publicacoes`, priority: 0.8, changeFrequency: 'weekly' as const },
    { url: `${BASE_URL}/contato`, priority: 0.8, changeFrequency: 'yearly' as const },
  ]

  const atuacaoPages = atuacaoSlugs.map((slug) => ({
    url: `${BASE_URL}/atuacao/${slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }))

  const artigoPages = artigosSlugs.map((slug) => ({
    url: `${BASE_URL}/publicacoes/${slug}`,
    priority: 0.7,
    changeFrequency: 'yearly' as const,
  }))

  return [...staticPages, ...atuacaoPages, ...artigoPages].map((page) => ({
    ...page,
    lastModified: new Date(),
  }))
}

