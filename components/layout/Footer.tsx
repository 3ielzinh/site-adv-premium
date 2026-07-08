import Link from 'next/link'
import { Phone, Mail, MapPin, Instagram, Linkedin } from 'lucide-react'

const atuacaoLinks = [
  { label: 'Crimes Contra a Vida', href: '/atuacao/crimes-contra-a-vida' },
  { label: 'Lavagem de Capitais', href: '/atuacao/lavagem-de-capitais' },
  { label: 'Habeas Corpus', href: '/atuacao/habeas-corpus' },
  { label: 'Execução Penal', href: '/atuacao/execucao-penal' },
  { label: 'Investigação Defensiva', href: '/atuacao/investigacao-defensiva' },
  { label: 'Consultoria Jurídica', href: '/atuacao/consultoria-juridica-criminal' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      className="bg-grafite dark:bg-black text-offwhite/80"
    >
      {/* CTA bar */}
      <div className="bg-vinho">
        <div className="container-site py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-heading text-display-sm text-white font-light">
              Precisando de orientação jurídica?
            </p>
            <p className="font-body text-sm text-white/70 mt-1">
              Entre em contato para agendar uma consulta.
            </p>
          </div>
          <Link href="/contato" className="btn-secondary shrink-0">
            Falar com a Dra. Advogada
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Identidade */}
          <div className="lg:col-span-1">
            <Link href="/" aria-label="Início" className="block mb-4">
              <span className="font-heading text-xl font-semibold text-white">
                Advogada Responsável
              </span>
              <span className="block font-body text-[10px] tracking-[0.25em] uppercase text-dourado mt-0.5">
                Advocacia Criminal
              </span>
            </Link>
            <p className="font-body text-sm text-offwhite/60 leading-relaxed mb-6">
              Atuação técnica e comprometida em Direito Criminal. 
              OAB/UF 000.000.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-offwhite/20 flex items-center justify-center text-offwhite/60 hover:border-dourado hover:text-dourado transition-all duration-200 focus-ring"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 border border-offwhite/20 flex items-center justify-center text-offwhite/60 hover:border-dourado hover:text-dourado transition-all duration-200 focus-ring"
              >
                <Linkedin size={15} />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-body text-xs tracking-[0.2em] uppercase text-dourado mb-5">
              Navegação
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'A Advogada', href: '/a-advogada' },
                { label: 'Atuação', href: '/atuacao' },
                { label: 'Trajetória Acadêmica', href: '/trajetoria-academica' },
                { label: 'Publicações', href: '/publicacoes' },
                { label: 'Contato', href: '/contato' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-offwhite/60 hover:text-dourado transition-colors focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Áreas de Atuação */}
          <div>
            <h3 className="font-body text-xs tracking-[0.2em] uppercase text-dourado mb-5">
              Áreas de Atuação
            </h3>
            <ul className="space-y-2.5">
              {atuacaoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-offwhite/60 hover:text-dourado transition-colors focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-body text-xs tracking-[0.2em] uppercase text-dourado mb-5">
              Contato
            </h3>
            <address className="not-italic space-y-4">
              <a
                href="tel:+5511999999999"
                className="flex items-start gap-3 font-body text-sm text-offwhite/60 hover:text-dourado transition-colors group focus-ring"
              >
                <Phone size={14} className="mt-0.5 shrink-0 group-hover:text-dourado" />
                <span>(11) 99999-9999</span>
              </a>
              <a
                href="mailto:contato@exemplo-advocacia.com.br"
                className="flex items-start gap-3 font-body text-sm text-offwhite/60 hover:text-dourado transition-colors group focus-ring"
              >
                <Mail size={14} className="mt-0.5 shrink-0 group-hover:text-dourado" />
                <span>contato@exemplo-advocacia.com.br</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="mt-0.5 shrink-0 text-offwhite/40" />
                <span className="font-body text-sm text-offwhite/60">
                  sua região, SP
                </span>
              </div>
            </address>
            <p className="mt-6 font-body text-xs text-offwhite/40 leading-relaxed">
              Seg – Sex: 9h às 18h
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-offwhite/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-offwhite/40 text-center sm:text-left">
            © {currentYear} Advogada Responsável Advocacia Criminal. Todos os direitos reservados.
          </p>
          <p className="font-body text-xs text-offwhite/30 text-center sm:text-right">
            OAB/UF 000.000 · Este site não constitui propaganda vedada pela OAB.
          </p>
        </div>
      </div>
    </footer>
  )
}

