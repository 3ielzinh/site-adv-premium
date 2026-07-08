import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/ui/Reveal'

export default function Apresentacao() {
  return (
    <section
      aria-labelledby="apresentacao-heading"
      className="section-padding bg-white dark:bg-grafite-light overflow-hidden"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Foto — placeholder substituível */}
          <Reveal direction="left">
            <div className="relative">
              {/* Frame decorativo */}
              <div
                className="absolute -top-4 -left-4 w-full h-full border border-dourado/30"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] bg-grafite/10 dark:bg-grafite overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80"
                  alt="Foto institucional — Dra. Advogada Responsável"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grafite/30 to-transparent" aria-hidden="true" />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-6 -right-6 bg-vinho px-6 py-4 text-white">
                <p className="font-heading text-3xl font-semibold">+20</p>
                <p className="font-body text-xs tracking-wider uppercase text-white/70">anos de experiência</p>
              </div>
            </div>
          </Reveal>

          {/* Texto */}
          <div className="lg:pl-8">
            <Reveal>
              <span className="section-label block mb-4">A Advogada</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="apresentacao-heading"
                className="section-heading mb-6"
              >
                Uma trajetória construída com dedicação ao Direito Criminal
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="gold-line mb-8" aria-hidden="true" />
            </Reveal>

            <Reveal delay={0.2}>
              <p className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed mb-4">
                A Dra. Advogada Responsável dedica mais de duas décadas ao Direito Penal, com atuação
                em casos de alta complexidade e comprometimento com a garantia dos direitos fundamentais
                de seus clientes.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed mb-8">
                Ex-Presidente da Comissão de Política Criminal e Penitenciária da 36ª Subseção da
                OAB/UF e integrante da Comissão de Direitos e Prerrogativas, alia experiência prática
                a atuação institucional relevante.
              </p>
            </Reveal>

            {/* Destaques institucionais */}
            <Reveal delay={0.3}>
              <ul className="space-y-3 mb-10" role="list" aria-label="Atuações institucionais">
                {[
                  'Ex-Presidente — Comissão de Política Criminal e Penitenciária, 36ª Subseção OAB/UF',
                  'Integrante da Comissão de Direitos e Prerrogativas — OAB/UF',
                  'Mais de 20 anos de atuação em Direito Criminal',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-dourado shrink-0" aria-hidden="true" />
                    <span className="font-body text-sm text-grafite/70 dark:text-offwhite/60">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.35}>
              <Link href="/a-advogada" className="btn-primary">
                Conhecer a trajetória
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

