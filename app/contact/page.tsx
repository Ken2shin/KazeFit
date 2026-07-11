'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ContactoPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Datos del formulario:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-brand-light flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
              KazeFit
            </span>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm hover:text-accent transition-colors">
            <ArrowLeft className="w-4 h-4" /> Volver
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contáctanos</h1>
          <p className="text-lg text-muted-foreground mb-12">
            ¿Tienes preguntas o sugerencias? Nos encantaría escuchar de ti. Ponte en contacto con nuestro equipo.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Formulario de Contacto */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all transform hover:scale-105"
                >
                  Enviar Mensaje
                </button>

                {submitted && (
                  <motion.div
                    className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-500"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ¡Gracias por tu mensaje! Te responderemos pronto.
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Información de Contacto */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="p-6 rounded-2xl glass">
                <Mail className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">Correo Electrónico</h3>
                <p className="text-muted-foreground">contacto@kazefit.app</p>
                <p className="text-muted-foreground">soporte@kazefit.app</p>
              </div>

              <div className="p-6 rounded-2xl glass">
                <Phone className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">Teléfono</h3>
                <p className="text-muted-foreground">+34 (555) 123-4567</p>
                <p className="text-sm text-muted-foreground mt-2">Disponible Lun-Vie, 9AM-6PM</p>
              </div>

              <div className="p-6 rounded-2xl glass">
                <MapPin className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">Oficina</h3>
                <p className="text-muted-foreground">KazeFit Inc.</p>
                <p className="text-muted-foreground">España</p>
              </div>

              <div className="p-6 rounded-2xl bg-muted/20">
                <h3 className="text-xl font-semibold mb-3">Tiempo de Respuesta</h3>
                <p className="text-sm text-muted-foreground">
                  Normalmente respondemos a consultas dentro de 24 horas en días laborables.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
