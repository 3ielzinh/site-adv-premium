export default function SchemaOrg() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': 'https://www.thaistravelho.adv.br/#legalservice',
        name: 'Thaís Silva Travelho Advocacia Criminal',
        description:
          'Escritório de advocacia criminal com atuação em Direito Penal, Habeas Corpus, Execução Penal, Lavagem de Capitais e Investigação Defensiva.',
        url: 'https://www.thaistravelho.adv.br',
        telephone: '+5511999999999',
        email: 'contato@thaistravelho.adv.br',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'São Paulo',
          addressRegion: 'SP',
          addressCountry: 'BR',
        },
        areaServed: {
          '@type': 'City',
          name: 'São Paulo',
        },
        priceRange: 'Sob consulta',
      },
      {
        '@type': 'Person',
        '@id': 'https://www.thaistravelho.adv.br/#person',
        name: 'Thaís Silva Travelho',
        jobTitle: 'Advogada Criminalista',
        description:
          'Advogada criminalista com mais de 20 anos de atuação. Ex-Presidente da Comissão de Política Criminal e Penitenciária da 36ª Subseção OAB/SP.',
        url: 'https://www.thaistravelho.adv.br/a-advogada',
        worksFor: { '@id': 'https://www.thaistravelho.adv.br/#legalservice' },
        alumniOf: {
          '@type': 'Organization',
          name: 'OAB/SP',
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
        '@id': 'https://www.thaistravelho.adv.br/#website',
        url: 'https://www.thaistravelho.adv.br',
        name: 'Dra. Thaís Silva Travelho — Advocacia Criminal',
        inLanguage: 'pt-BR',
        publisher: { '@id': 'https://www.thaistravelho.adv.br/#legalservice' },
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
