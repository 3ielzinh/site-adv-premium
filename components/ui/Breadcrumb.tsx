import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  light?: boolean
}

export default function Breadcrumb({ items, light = false }: BreadcrumbProps) {
  const textClass = light
    ? 'text-white/50 hover:text-white/80'
    : 'text-grafite/40 dark:text-offwhite/40 hover:text-grafite dark:hover:text-offwhite'

  const separatorClass = light ? 'text-white/30' : 'text-grafite/30 dark:text-offwhite/30'
  const currentClass = light ? 'text-dourado' : 'text-dourado'

  return (
    <nav aria-label="Localização na página">
      <ol className="flex flex-wrap items-center gap-1.5 font-body text-xs">
        <li>
          <Link href="/" className={cn('flex items-center transition-colors focus-ring', textClass)}>
            <Home size={12} aria-hidden="true" />
            <span className="sr-only">Início</span>
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight size={11} className={separatorClass} aria-hidden="true" />
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className={cn('transition-colors focus-ring', textClass)}>
                {item.label}
              </Link>
            ) : (
              <span className={currentClass} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>

      {/* Schema breadcrumb */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Início',
                item: 'https://www.exemplo-advocacia.com.br',
              },
              ...items.map((item, i) => ({
                '@type': 'ListItem',
                position: i + 2,
                name: item.label,
                item: item.href
                  ? `https://www.exemplo-advocacia.com.br${item.href}`
                  : undefined,
              })),
            ],
          }),
        }}
      />
    </nav>
  )
}

