'use client'

import { useState } from 'react'
import Reveal from '@/components/ui/Reveal'
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const contactSchema = z.object({
  nome: z.string().min(2, 'Informe seu nome completo').max(80),
  email: z.string().email('E-mail inválido'),
  telefone: z.string().min(10, 'Telefone inválido').max(20),
  assunto: z.string().min(5, 'Informe o assunto').max(120),
  mensagem: z.string().min(20, 'Descreva brevemente sua situação (mín. 20 caracteres)').max(2000),
})

type ContactForm = z.infer<typeof contactSchema>

export default function ContatoSection() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (data: ContactForm) => {
    // Integrar com serviço de e-mail (Resend, SendGrid, etc.)
    await new Promise((r) => setTimeout(r, 1000))
    console.log('Formulário:', data)
    setSubmitted(true)
  }

  return (
    <section
      aria-labelledby="contato-heading"
      className="section-padding bg-offwhite dark:bg-grafite"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <Reveal>
              <span className="section-label block mb-4">Contato</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="contato-heading" className="section-heading mb-6">
                Entre em contato
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="gold-line mb-8" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-base text-grafite/70 dark:text-offwhite/60 leading-relaxed mb-10">
                Para dúvidas jurídicas, agendamento de consultas ou informações sobre nossos
                serviços, utilize um dos canais abaixo. O atendimento é realizado com
                discrição e atenção.
              </p>
            </Reveal>

            <address className="not-italic space-y-5">
              {[
                {
                  icon: Phone,
                  label: 'Telefone',
                  value: '(11) 99999-9999',
                  href: 'tel:+5511999999999',
                },
                {
                  icon: MessageCircle,
                  label: 'WhatsApp',
                  value: '(11) 99999-9999',
                  href: 'https://wa.me/5511999999999',
                },
                {
                  icon: Mail,
                  label: 'E-mail',
                  value: 'contato@exemplo-advocacia.com.br',
                  href: 'mailto:contato@exemplo-advocacia.com.br',
                },
                {
                  icon: MapPin,
                  label: 'Endereço',
                  value: 'sua região, SP',
                  href: undefined,
                },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.label} delay={0.25 + i * 0.07}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 border border-dourado/30 flex items-center justify-center shrink-0">
                        <Icon size={16} strokeWidth={1.5} className="text-dourado" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-body text-xs tracking-[0.15em] uppercase text-grafite/40 dark:text-offwhite/40 mb-0.5">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="font-body text-sm text-grafite dark:text-offwhite hover:text-vinho dark:hover:text-dourado transition-colors focus-ring"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="font-body text-sm text-grafite dark:text-offwhite">
                            {item.value}
                          </span>
                        )}
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </address>

            <Reveal delay={0.55}>
              <div className="mt-8 flex items-start gap-4">
                <div className="w-10 h-10 border border-dourado/30 flex items-center justify-center shrink-0">
                  <Clock size={16} strokeWidth={1.5} className="text-dourado" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-body text-xs tracking-[0.15em] uppercase text-grafite/40 dark:text-offwhite/40 mb-0.5">
                    Horário de atendimento
                  </p>
                  <p className="font-body text-sm text-grafite dark:text-offwhite">
                    Segunda a Sexta, das 9h às 18h
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Formulário */}
          <Reveal delay={0.15} direction="right">
            <div className="bg-white dark:bg-grafite-light border border-[var(--border-color)] p-8 lg:p-10">
              {submitted ? (
                <div className="flex flex-col items-center text-center py-8 gap-4">
                  <CheckCircle size={48} strokeWidth={1.5} className="text-dourado" aria-hidden="true" />
                  <h3 className="font-heading text-2xl text-grafite dark:text-offwhite">
                    Mensagem enviada
                  </h3>
                  <p className="font-body text-sm text-grafite/60 dark:text-offwhite/60">
                    Sua mensagem foi recebida. Entraremos em contato em breve.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-label="Formulário de contato"
                >
                  <h3 className="font-heading text-2xl text-grafite dark:text-offwhite mb-8">
                    Envie uma mensagem
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="nome" className="block font-body text-xs tracking-[0.12em] uppercase text-grafite/60 dark:text-offwhite/60 mb-2">
                        Nome completo *
                      </label>
                      <input
                        id="nome"
                        type="text"
                        autoComplete="name"
                        aria-required="true"
                        aria-describedby={errors.nome ? 'nome-error' : undefined}
                        {...register('nome')}
                        className="w-full h-12 px-4 bg-offwhite dark:bg-grafite border border-[var(--border-color)] font-body text-sm text-grafite dark:text-offwhite placeholder-grafite/30 dark:placeholder-offwhite/30 focus:outline-none focus:border-vinho dark:focus:border-dourado transition-colors"
                      />
                      {errors.nome && (
                        <p id="nome-error" role="alert" className="mt-1.5 font-body text-xs text-red-600">
                          {errors.nome.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block font-body text-xs tracking-[0.12em] uppercase text-grafite/60 dark:text-offwhite/60 mb-2">
                        E-mail *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        aria-required="true"
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        {...register('email')}
                        className="w-full h-12 px-4 bg-offwhite dark:bg-grafite border border-[var(--border-color)] font-body text-sm text-grafite dark:text-offwhite placeholder-grafite/30 dark:placeholder-offwhite/30 focus:outline-none focus:border-vinho dark:focus:border-dourado transition-colors"
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-1.5 font-body text-xs text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="telefone" className="block font-body text-xs tracking-[0.12em] uppercase text-grafite/60 dark:text-offwhite/60 mb-2">
                        Telefone *
                      </label>
                      <input
                        id="telefone"
                        type="tel"
                        autoComplete="tel"
                        aria-required="true"
                        aria-describedby={errors.telefone ? 'telefone-error' : undefined}
                        {...register('telefone')}
                        className="w-full h-12 px-4 bg-offwhite dark:bg-grafite border border-[var(--border-color)] font-body text-sm text-grafite dark:text-offwhite placeholder-grafite/30 dark:placeholder-offwhite/30 focus:outline-none focus:border-vinho dark:focus:border-dourado transition-colors"
                      />
                      {errors.telefone && (
                        <p id="telefone-error" role="alert" className="mt-1.5 font-body text-xs text-red-600">
                          {errors.telefone.message}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="assunto" className="block font-body text-xs tracking-[0.12em] uppercase text-grafite/60 dark:text-offwhite/60 mb-2">
                        Assunto *
                      </label>
                      <input
                        id="assunto"
                        type="text"
                        aria-required="true"
                        aria-describedby={errors.assunto ? 'assunto-error' : undefined}
                        {...register('assunto')}
                        className="w-full h-12 px-4 bg-offwhite dark:bg-grafite border border-[var(--border-color)] font-body text-sm text-grafite dark:text-offwhite placeholder-grafite/30 dark:placeholder-offwhite/30 focus:outline-none focus:border-vinho dark:focus:border-dourado transition-colors"
                      />
                      {errors.assunto && (
                        <p id="assunto-error" role="alert" className="mt-1.5 font-body text-xs text-red-600">
                          {errors.assunto.message}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="mensagem" className="block font-body text-xs tracking-[0.12em] uppercase text-grafite/60 dark:text-offwhite/60 mb-2">
                        Mensagem *
                      </label>
                      <textarea
                        id="mensagem"
                        rows={5}
                        aria-required="true"
                        aria-describedby={errors.mensagem ? 'mensagem-error' : 'mensagem-hint'}
                        {...register('mensagem')}
                        className="w-full px-4 py-3 bg-offwhite dark:bg-grafite border border-[var(--border-color)] font-body text-sm text-grafite dark:text-offwhite placeholder-grafite/30 dark:placeholder-offwhite/30 focus:outline-none focus:border-vinho dark:focus:border-dourado transition-colors resize-none"
                      />
                      <p id="mensagem-hint" className="mt-1.5 font-body text-xs text-grafite/40 dark:text-offwhite/40">
                        Não informe dados sigilosos. Descreva brevemente sua situação.
                      </p>
                      {errors.mensagem && (
                        <p id="mensagem-error" role="alert" className="mt-1 font-body text-xs text-red-600">
                          {errors.mensagem.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    aria-label="Enviar mensagem"
                  >
                    {isSubmitting ? (
                      'Enviando...'
                    ) : (
                      <>
                        <Send size={15} aria-hidden="true" />
                        Enviar mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

