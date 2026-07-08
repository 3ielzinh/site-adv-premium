export default function SchemaOrg() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': 'https://www.exemplo-advocacia.com.br/#legalservice',
        name: 'Advogada Responsável Advocacia Criminal',
        description:
          'Escritório de advocacia criminal com atuação em Direito Penal, Habeas Corpus, Execução Penal, Lavagem de Capitais e Investigação Defensiva.',
        url: 'https://www.exemplo-advocacia.com.br',
        telephone: '+5511999999999',
        email: 'contato@exemplo-advocacia.com.br',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'sua região',
          addressRegion: 'SP',
          addressCountry: 'BR',
        },
        areaServed: {
          '@type': 'City',
          name: 'sua região',
        },
        priceRange: 'Sob consulta',
      },
      {
        '@type': 'Person',
        '@id': 'https://www.exemplo-advocacia.com.br/#person',
        name: 'Advogada Responsável',
        jobTitle: 'Advogada Criminalista',
        description:
          'Advogada criminalista com mais de 20 anos de atuação. Ex-Presidente da Comissão de Política Criminal e Penitenciária da 36ª Subseção OAB/UF.',
        url: 'https://www.exemplo-advocacia.com.br/a-advogada',
        worksFor: { '@id': 'https://www.exemplo-advocacia.com.br/#legalservice' },
        alumniOf: {
          '@type': 'Organization',
          name: 'OAB/UF',
        },
        knowsAbout: [
          'Direito Criminal',
          'Direito Penal',
          'Habeas Corpus',
          'Execução Penal',
          'Lavagem de Capitais',
          'Crimes Contra a Administração Pública',
          'Investigação Defensiva',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.exemplo-advocacia.com.br/#website',
        url: 'https://www.exemplo-advocacia.com.br',
        name: 'Dra. Advogada Responsável — Advocacia Criminal',
        inLanguage: 'pt-BR',
        publisher: { '@id': 'https://www.exemplo-advocacia.com.br/#legalservice' },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

