import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-offwhite dark:bg-grafite flex items-center justify-center">
      <div className="container-site text-center max-w-lg py-20">
        <p className="font-heading text-[8rem] font-semibold text-vinho/10 dark:text-dourado/10 leading-none">
          404
        </p>
        <h1 className="font-heading text-display-sm text-grafite dark:text-offwhite -mt-8 mb-4">
          Página não encontrada
        </h1>
        <p className="font-body text-sm text-grafite/60 dark:text-offwhite/50 leading-relaxed mb-10">
          A página que você procura não existe ou foi movida.
        </p>
        <Link href="/" className="btn-primary">
          Voltar ao início
        </Link>
      </div>
    </div>
  )
}
