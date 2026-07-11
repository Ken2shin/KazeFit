'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Share2, Bookmark, Palette, Flame } from 'lucide-react'
import { motion } from 'framer-motion'

export default function PinterestIntegrationPage() {
  const pinterestCaracterísticas = [
    {
      title: 'Descubrimiento de Inspiración',
      description: 'Explora millones de ideas de atuendos e inspiración de moda directamente desde Pinterest',
      icon: Palette,
    },
    {
      title: 'Análisis de Tendencias',
      description: 'KazeFit analiza atuendos tendencia en Pinterest para mantener tus recomendaciones actuales',
      icon: Flame,
    },
    {
      title: 'Guardado Fluido',
      description: 'Guarda tus combinaciones de atuendos favoritas en tableros de Pinterest al instante',
      icon: Bookmark,
    },
    {
      title: 'Compartir Social',
      description: 'Comparte tus atuendos generados por KazeFit a Pinterest y redes sociales fácilmente',
      icon: Share2,
    },
  ]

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
            <ArrowLeft className="w-4 h-4" /> Volver Inicio
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Integración con Pinterest</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Conecta sin problemas KazeFit con Pinterest para descubrir inspiración de moda infinita y comparte tus atuendos perfectos
          </p>

          {/* Logo de Pinterest y Conexión */}
          <motion.div
            className="mb-16 p-12 rounded-3xl glass text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-8">
              <div className="text-6xl">📌</div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Conectar con Pinterest</h2>
            <p className="text-muted-foreground mb-8">
              Vincula tus cuentas de KazeFit y Pinterest para desbloquear características de integración exclusivas
            </p>
            <motion.button
              className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Conectar Cuenta de Pinterest
            </motion.button>
          </motion.div>

          {/* Cuadrícula de Características */}
          <h2 className="text-3xl font-bold mb-8">Características de Integración</h2>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {pinterestCaracterísticas.map((feature, i) => (
              <motion.div
                key={i}
                className="p-8 rounded-2xl glass hover:bg-card transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <feature.icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* How It Works */}
          <motion.section
            className="mb-16 p-12 rounded-3xl glass"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Cómo Funciona</h2>

            <div className="space-y-6">
              {[
                {
                  number: '1',
                  title: 'Conectar Cuenta',
                  description: 'Autoriza a KazeFit para acceder a tu cuenta de Pinterest de forma segura'
                },
                {
                  number: '2',
                  title: 'Obtener Inspiración',
                  description: 'KazeFit analiza tus tableros y pines que te gustan'
                },
                {
                  number: '3',
                  title: 'Aprender Tendencias',
                  description: 'El algoritmo aprende estilos tendencia e los incorpora en recomendaciones'
                },
                {
                  number: '4',
                  title: 'Compartir y Descubrir',
                  description: 'Guarda recomendaciones a Pinterest y descubre nuevas ideas continuamente'
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  className="flex gap-6 p-6 rounded-2xl glass hover:bg-card transition-colors group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-bold text-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {step.number}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-1">{step.title}</h4>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Privacy & Security */}
          <motion.section
            className="p-12 rounded-3xl bg-muted/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Privacidad y Seguridad</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Tus Datos son Seguros</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Autenticación segura OAuth 2.0</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Sin contraseñas almacenadas</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Transmisión de datos encriptada</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Cumplimiento GDPR</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Tú Controlas Todo</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-accent">🎛️</span>
                    <span>Revoca acceso en cualquier momento</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">🎛️</span>
                    <span>Controla qué datos se comparten</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">🎛️</span>
                    <span>Elige qué recomendaciones usar</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">🎛️</span>
                    <span>Administra configuración de privacidad</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Sample Use Cases */}
          <motion.section
            className="mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Casos de Uso Ejemplares</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Entusiasta de la Moda',
                  description: 'Mantente actualizado con las últimas tendencias de tus cuentas de moda favoritas de Pinterest'
                },
                {
                  title: 'Constructor de Estilo',
                  description: 'Crea tableros de inspiración de atuendos y deja que KazeFit los coincida desde tu guardarropa'
                },
                {
                  title: 'Compartidor Social',
                  description: 'Comparte tus recomendaciones de KazeFit directamente a Pinterest e inspira a otros'
                }
              ].map((useCase, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl glass hover:bg-card transition-all group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <h3 className="font-bold mb-3 group-hover:text-accent transition-colors">{useCase.title}</h3>
                  <p className="text-sm text-muted-foreground">{useCase.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Preguntas */}
          <motion.section
            className="mt-16 p-12 rounded-3xl glass"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Preguntas Frecuentes</h2>

            <div className="space-y-4">
              {[
                {
                  q: '¿Es necesaria la integración de Pinterest para usar KazeFit?',
                  a: '¡No! La integración de Pinterest es opcional. KazeFit funciona perfectamente bien sin ella, pero conectar mejora la experiencia con datos de tendencias e inspiración.'
                },
                {
                  q: '¿Puedo desconectar Pinterest de KazeFit?',
                  a: 'Sí, puedes revocar el acceso en cualquier momento desde la configuración de tu cuenta. Tus datos de Pinterest no serán accedidos después de la desconexión.'
                },
                {
                  q: '¿Qué datos accede KazeFit de Pinterest?',
                  a: 'KazeFit solo accede a tus tableros y pines que explícitamente permites. Nunca accedemos a tus mensajes o datos privados.'
                },
                {
                  q: '¿Es segura mi contraseña de Pinterest?',
                  a: 'Tu contraseña nunca se comparte con KazeFit. Utilizamos autenticación OAuth segura, así que autorizas directamente con Pinterest.'
                }
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl glass hover:bg-card transition-colors"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <h4 className="font-semibold mb-2">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  )
}
