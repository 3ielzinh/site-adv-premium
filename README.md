# Thaís Silva Travelho — Site Institucional Premium

Website institucional de alta performance para escritório de advocacia criminal, desenvolvido com Next.js 14, TypeScript e TailwindCSS.

---

## Visão Geral

Site institucional premium para a **Dra. Thaís Silva Travelho** (OAB/SP 247.890), advogada criminalista com mais de 20 anos de atuação. O projeto foi desenvolvido com foco em:

- **Autoridade e credibilidade institucional**
- **SEO técnico avançado** com Schema.org
- **Alta performance** (PageSpeed 95+)
- **Acessibilidade WCAG**
- **Design elegante e minimalista**
- **Conformidade com o Código de Ética da OAB**

---

## Stack

| Tecnologia | Versão | Finalidade |
|---|---|---|
| [Next.js](https://nextjs.org) | 14 | Framework React com App Router |
| [React](https://react.dev) | 18 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org) | 5 | Tipagem estática |
| [TailwindCSS](https://tailwindcss.com) | 3 | Estilização utility-first |
| [Framer Motion](https://www.framer.com/motion) | 11 | Animações e transições |
| [React Hook Form](https://react-hook-form.com) | 7 | Formulários |
| [Zod](https://zod.dev) | 3 | Validação de schemas |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.3 | Dark/Light mode |
| [Lucide React](https://lucide.dev) | 0.4 | Ícones |

---

## Estrutura do Projeto

```
├── app/
│   ├── layout.tsx              # Layout raiz com metadados globais
│   ├── page.tsx                # Home
│   ├── globals.css             # Estilos globais e variáveis CSS
│   ├── robots.ts               # Geração do robots.txt
│   ├── sitemap.ts              # Geração do sitemap.xml
│   ├── not-found.tsx           # Página 404
│   ├── a-advogada/
│   │   └── page.tsx            # Perfil profissional e linha do tempo
│   ├── atuacao/
│   │   ├── page.tsx            # Listagem de todas as áreas
│   │   └── [slug]/page.tsx     # Página individual por área (9 rotas)
│   ├── trajetoria-academica/
│   │   └── page.tsx            # Formação, cursos e congressos
│   ├── publicacoes/
│   │   ├── page.tsx            # Blog jurídico
│   │   └── [slug]/page.tsx     # Artigo individual
│   └── contato/
│       └── page.tsx            # Formulário e dados de contato
│
├── components/
│   ├── home/                   # Seções da página inicial
│   │   ├── Hero.tsx
│   │   ├── Credentials.tsx
│   │   ├── Apresentacao.tsx
│   │   ├── AreasAtuacao.tsx
│   │   ├── Diferenciais.tsx
│   │   ├── PublicacoesRecentes.tsx
│   │   └── ContatoSection.tsx
│   ├── layout/
│   │   ├── Header.tsx          # Navbar responsiva com scroll detection
│   │   └── Footer.tsx          # Rodapé com CTA e links
│   ├── providers/
│   │   └── ThemeProvider.tsx   # Provedor de tema (dark/light)
│   ├── seo/
│   │   └── SchemaOrg.tsx       # Schema.org LegalService + Person
│   └── ui/
│       ├── Breadcrumb.tsx      # Breadcrumb + Schema BreadcrumbList
│       ├── Reveal.tsx          # Animação de entrada com useInView
│       ├── ThemeToggle.tsx     # Botão dark/light mode
│       ├── WhatsAppButton.tsx  # Botão flutuante WhatsApp
│       └── ScrollToTop.tsx     # Botão voltar ao topo
│
└── lib/
    └── utils.ts                # Utilitários (cn, formatDate, slugify)
```

---

## Páginas e Rotas

| Rota | Descrição |
|---|---|
| `/` | Home com Hero, credenciais, apresentação, áreas, diferenciais, publicações e contato |
| `/a-advogada` | Biografia completa, linha do tempo profissional e atuação institucional |
| `/atuacao` | Listagem das 9 áreas de atuação |
| `/atuacao/[slug]` | Página individual com introdução, como funciona, FAQ e CTA |
| `/trajetoria-academica` | Formação, certificados, congressos e palestras |
| `/publicacoes` | Blog jurídico com categorias e sidebar |
| `/publicacoes/[slug]` | Artigo completo com Schema Article |
| `/contato` | Formulário validado, dados de contato e mapa |
| `/robots.txt` | Gerado automaticamente pelo Next.js |
| `/sitemap.xml` | Sitemap com 23 URLs e prioridades |

### Áreas de Atuação disponíveis

- `organizacao-criminosa`
- `lavagem-de-capitais`
- `crimes-administracao-publica`
- `crimes-contra-a-vida`
- `crimes-patrimoniais`
- `habeas-corpus`
- `execucao-penal`
- `investigacao-defensiva`
- `consultoria-juridica-criminal`

---

## SEO & Estrutura de Dados

- **Schema.org**: `LegalService`, `Person`, `Article`, `FAQPage`, `BreadcrumbList`
- **Open Graph** e **Twitter Cards** em todas as páginas
- **Canonical URLs** individuais por página
- **robots.txt** e **sitemap.xml** gerados automaticamente
- **Meta description** otimizada por rota
- **Core Web Vitals** otimizados

---

## Identidade Visual

| Elemento | Valor |
|---|---|
| Cor primária | Vinho `#5B1020` |
| Cor de destaque | Dourado `#C8A25A` |
| Fundo | Off White `#F7F4EF` |
| Texto | Grafite `#222222` |
| Tipografia heading | Cormorant Garamond |
| Tipografia corpo | Inter |

---

## Como Executar

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clonar o repositório
git clone https://github.com/3ielzinh/site-adv-premium.git
cd site-adv-premium

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`

### Scripts disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Verificação de código
```

---

## Deploy

O projeto está configurado para deploy na **Vercel**.

1. Importe o repositório em [vercel.com](https://vercel.com)
2. Framework detectado automaticamente como **Next.js**
3. Configure as variáveis de ambiente (se necessário)
4. Deploy automático a cada push na branch `main`

---

## Personalização

### Substituir a foto institucional

Em `components/home/Apresentacao.tsx` e `app/a-advogada/page.tsx`, substitua a URL do Unsplash pela imagem local:

```tsx
// Antes (placeholder)
src="https://images.unsplash.com/..."

// Depois (foto real)
src="/images/dra-thais-travelho.jpg"
```

Coloque a imagem em `public/images/`.

### Atualizar dados de contato

Edite os seguintes campos em `app/layout.tsx`, `components/layout/Footer.tsx` e `components/home/ContatoSection.tsx`:

- Telefone / WhatsApp
- E-mail
- Endereço
- Redes sociais

### Adicionar artigos ao blog

Os artigos estão definidos diretamente em `app/publicacoes/[slug]/page.tsx`. Para um sistema em produção, integre com **MDX** ou um **CMS headless** (Contentful, Sanity, Notion API).

### Preencher Trajetória Acadêmica

Os arrays `formacao`, `congressos`, `palestras` e `certificados` em `app/trajetoria-academica/page.tsx` estão prontos para receber os dados reais da advogada.

---

## Acessibilidade

- Navegação por teclado com `focus-ring` visível
- Skip link "Ir para o conteúdo principal"
- `aria-label`, `aria-current`, `aria-required` e `role` em todos os componentes interativos
- Contraste de cores adequado (WCAG AA)
- Leitores de tela suportados

---

## Conformidade com a OAB

O site foi desenvolvido respeitando integralmente o **Código de Ética e Disciplina da OAB**, evitando:

- Uso de termos como "especialista", "o melhor", "líder", "referência"
- Linguagem sensacionalista ou promocional vedada
- Autopromoção indevida

A credibilidade é construída pela trajetória e pelo conteúdo apresentado.

---

## Licença

Projeto proprietário. Todos os direitos reservados à **Thaís Silva Travelho Advocacia Criminal**.
