import Reveal from '@/components/ui/Reveal'
import { Award, Users, BookOpen, Scale } from 'lucide-react'

const credentials = [
  {
    icon: Scale,
    value: '+20',
    label: 'Anos de Atuação',
    description: 'em Direito Criminal',
  },
  {
    icon: Award,
    value: 'OAB/UF',
    label: '000.000',
    description: 'Registro ativo',
  },
  {
    icon: Users,
    value: 'Ex-Presidente',
    label: 'Comissão OAB',
    description: 'Política Criminal e Penitenciária — 36ª Subseção',
  },
  {
    icon: BookOpen,
    value: 'Membro',
    label: 'Comissão de Direitos',
    description: 'Direitos e Prerrogativas — OAB/UF',
  },
]

export default function Credentials() {
  return (
    <section
      aria-label="Credenciais profissionais"
      className="bg-vinho"
    >
      <div className="container-site section-padding-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {credentials.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="bg-vinho px-8 py-10 group hover:bg-vinho-dark transition-colors duration-300">
                  <Icon
                    size={22}
                    className="text-dourado mb-5"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                  <p className="font-heading text-2xl font-semibold text-white mb-1">
                    {item.value}
                  </p>
                  <p className="font-body text-sm font-medium text-dourado mb-2">
                    {item.label}
                  </p>
                  <p className="font-body text-xs text-white/50 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

