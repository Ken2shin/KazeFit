'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Brain, Cloud, Heart, Zap, TrendingUp, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Brain,
    title: 'Recomendaciones Impulsadas por IA',
    description: 'Nuestra IA avanzada analiza tu guardarropa y genera combinaciones de atuendos personalizadas.',
    details: [
      'Sugerencias de atuendos instantáneas',
      'Aprendiendo de tus preferencias',
      'Reconocimiento de patrones de estilo',
      'Personalización a lo largo del tiempo'
    ]
  },
  {
    icon: Cloud,
    title: 'Sistema Adaptable al Clima',
    description: 'La integración de clima en tiempo real asegura que tus atuendos siempre sean apropiados para el clima.',
    details: [
      'Datos de clima en tiempo real',
      'Sugerencias basadas en temperatura',
      'Alertas de precipitación',
      'Recomendaciones estacionales'
    ]
  },
  {
    icon: Heart,
    title: 'Guardarropa Digital',
    description: 'Construye y organiza tu completo guardarropa digital con categorización automática.',
    details: [
      'Organización basada en fotos',
      'Etiquetado automático',
      'Coordinación de colores',
      'Seguimiento de tela y estilo'
    ]
  },
  {
    icon: TrendingUp,
    title: 'Integración con Pinterest',
    description: 'Descubre atuendos tendencia e inspírate en la moda de Pinterest.',
    details: [
      'Descubrimiento de tendencias',
      'Tablas de inspiración',
      'Recomendaciones de moda',
      'Comparación de estilos'
    ]
  },
  {
    icon: Zap,
    title: 'Algoritmo EdgeRank AI',
    description: 'Nuestro algoritmo patentado clasifica atuendos basándose en múltiples factores inteligentes.',
    details: [
      'Clasificación multifactorial',
      'Análisis de ocasión',
      'Puntuación de compatibilidad',
      'Priorización inteligente'
    ]
  },
  {
    icon: Shield,
    title: 'Privacidad y Seguridad',
    description: 'Tus datos están protegidos con seguridad de grado empresarial y estándares de privacidad.',
    details: [
      'Cifrado de extremo a extremo',
      'Cumplimiento GDPR',
      'Datos controlados por el usuario',
      'Políticas transparentes'
    ]
  }
]

export default function FeaturesPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Características Poderosas</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            KazeFit combina inteligencia artificial avanzada, datos de clima en tiempo real y experiencia en moda para crear la experiencia definitiva de recomendación de atuendos.
          </p>

          {/* Características Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-2xl glass hover:bg-card transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-brand/20 to-brand-light/20 group-hover:from-accent/20 group-hover:to-accent/10 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>

                <ul className="space-y-2 ml-12">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* How It Works Section */}
          <motion.section
            className="mt-20 p-12 rounded-3xl glass"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center">Cómo Funciona</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  number: '1',
                  title: 'Sube tu Guardarropa',
                  description: 'Toma fotos de tu ropa o importa desde tu galería existente.'
                },
                {
                  number: '2',
                  title: 'La IA Analiza',
                  description: 'Nuestra IA categoriza y etiqueta automáticamente todas tus prendas.'
                },
                {
                  number: '3',
                  title: 'Integración del Clima',
                  description: 'El sistema obtiene el clima actual y analiza las condiciones.'
                },
                {
                  number: '4',
                  title: 'Obtén Recomendaciones',
                  description: 'Recibe sugerencias de atuendos personalizados al instante.'
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  className="text-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {i < 3 && (
                    <div className="hidden md:block absolute w-12 h-0.5 bg-gradient-to-r from-brand to-brand-light absolute mt-6 -right-6" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Benefits Section */}
          <motion.section
            className="mt-20 bg-muted/10 rounded-3xl p-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-12">¿Por Qué Elegir KazeFit?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Ahorra Tiempo</h3>
                <p className="text-muted-foreground">
                  Nunca vuelvas a perder tiempo decidiendo qué ponerte. Obtén recomendaciones de atuendos en segundos.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Exprésate</h3>
                <p className="text-muted-foreground">
                  Descubre nuevas combinaciones que se adapten perfectamente a tu estilo y personalidad.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Aprendizaje Inteligente</h3>
                <p className="text-muted-foreground">
                  Nuestra IA aprende de tu retroalimentación y mejora las recomendaciones con el tiempo.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Siempre Preparado</h3>
                <p className="text-muted-foreground">
                  Siempre listo para cualquier clima con recomendaciones adaptables al clima.
                </p>
              </div>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">¿Listo para transformar tu guardarropa?</h2>
            <a href="/apk/KazeFit.apk" download className="inline-block px-8 py-4 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all transform hover:scale-105">
              Descargar KazeFit Ahora
            </a>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
