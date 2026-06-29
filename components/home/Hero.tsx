'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      aria-label="Apresentação principal"
      className="relative min-h-screen flex items-center overflow-hidden bg-grafite"
    >
      {/* Background image placeholder — substituir pela foto institucional */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-grafite via-grafite/90 to-vinho/30"
        aria-hidden="true"
      />

      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8A25A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Vertical line decoration */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-dourado/20 hidden xl:block" aria-hidden="true" />

      <div className="container-site relative z-10 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="gold-line-sm" aria-hidden="true" />
            <span className="section-label text-dourado">OAB/SP 247.890</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-heading text-display-xl text-white font-light leading-[1.08] mb-6"
          >
            Dra.{' '}
            <span className="font-semibold italic">Thaís Silva</span>
            <br />
            <span className="font-semibold">Travelho</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-body text-lg text-white/70 leading-relaxed max-w-xl mb-10"
          >
            Advogada criminalista com mais de 20 anos de atuação em Direito Penal.
            Comprometida com a defesa dos direitos fundamentais e a busca por justiça.
          </motion.p>

          {/* Credenciais rápidas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-wrap gap-x-8 gap-y-3 mb-12"
          >
            {[
              '+20 anos de atuação',
              'Ex-Presidente — Comissão OAB/SP',
              'Direito Penal e Criminal',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-dourado" aria-hidden="true" />
                <span className="font-body text-sm text-white/60">{item}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/contato" className="btn-secondary">
              Agendar Consulta
            </Link>
            <Link
              href="/a-advogada"
              className="inline-flex items-center gap-2 px-8 py-3.5 font-body text-sm font-medium tracking-[0.12em] uppercase text-white/80 hover:text-white border border-white/20 hover:border-white/50 transition-all duration-300 focus-ring"
            >
              Conhecer a Advogada
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        aria-hidden="true"
      >
        <span className="font-body text-[10px] tracking-[0.2em] uppercase">Role</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
