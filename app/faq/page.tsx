'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const faqs = [
  {
    question: '¿Qué es KazeFit?',
    answer: 'KazeFit es una aplicación de moda impulsada por IA que proporciona recomendaciones de atuendos personalizadas basadas en tu guardarropa, condiciones climáticas y preferencias de estilo personal.'
  },
  {
    question: '¿Cómo funciona el sistema de recomendación de IA?',
    answer: 'KazeFit utiliza modelos avanzados de aprendizaje automático, incluyendo Google Gemini y Groq AI, para analizar tu inventario de ropa, las condiciones climáticas actuales y tus preferencias de estilo para generar combinaciones de atuendos.'
  },
  {
    question: '¿Son seguros mis datos del guardarropa?',
    answer: 'Sí, la seguridad es una prioridad principal. Todos tus datos están encriptados, almacenados de forma segura en Firebase y protegidos por medidas de seguridad estándar de la industria. Consulta nuestra Política de Privacidad para obtener más detalles.'
  },
  {
    question: '¿Cómo funciona la integración del clima?',
    answer: 'KazeFit utiliza datos de clima en tiempo real de OpenWeather API para entender las condiciones actuales y sugerir atuendos apropiados para la temperatura, precipitación y otros factores climáticos.'
  },
  {
    question: '¿Puedo integrar Pinterest con KazeFit?',
    answer: '¡Sí! KazeFit se integra con Pinterest para ayudarte a descubrir inspiración de moda y comparar tus atuendos con estilos tendencia en la plataforma.'
  },
  {
    question: '¿Cómo cargo mi guardarropa?',
    answer: 'Puedes cargar fotos de tus prendas directamente en la aplicación. KazeFit las detectará y categorizará automáticamente usando tecnología de visión por computadora.'
  },
  {
    question: '¿Qué es EdgeRank AI?',
    answer: 'EdgeRank AI es nuestro algoritmo patentado que clasifica combinaciones de atuendos basándose en múltiples factores, incluyendo compatibilidad climática, idoneidad de la ocasión, coordinación de colores y tus preferencias de estilo.'
  },
  {
    question: '¿Está KazeFit disponible en iOS y Android?',
    answer: 'Sí, KazeFit está disponible tanto en iOS (App Store) como en Android (Google Play Store). Descarga la aplicación para comenzar.'
  },
  {
    question: '¿Qué pasa si no me gusta una recomendación?',
    answer: 'Puedes calificar las recomendaciones como útiles o no útiles. KazeFit aprende de tu retroalimentación para mejorar sugerencias futuras y personalizar mejor las recomendaciones con el tiempo.'
  },
  {
    question: '¿Hay algún costo para usar KazeFit?',
    answer: 'KazeFit ofrece una versión gratuita con características básicas. Es posible que haya características premium disponibles como compras dentro de la aplicación. Consulta la aplicación para conocer los precios actuales.'
  },
  {
    question: '¿Cómo utiliza KazeFit la IA de manera responsable?',
    answer: 'Utilizamos IA de manera ética y transparente. Nuestro IA está diseñada para mejorar tu elección personal, no reemplazar tu criterio de estilo. No recopilamos datos innecesarios y respetamos tu privacidad.'
  },
  {
    question: '¿Cómo puedo contactar al soporte?',
    answer: 'Puedes ponerte en contacto con nuestro equipo de soporte a través de correo electrónico en support@kaze.app o a través de nuestra página de contacto. Típicamente respondemos dentro de 24 horas.'
  }
]

export default function PreguntasPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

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

      <main className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Preguntas Frecuentes</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Encuentra respuestas a preguntas comunes sobre KazeFit y cómo aprovechar al máximo nuestra aplicación de moda impulsada por IA.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="rounded-lg border border-border/50 overflow-hidden"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="w-full p-6 text-left flex items-start justify-between hover:bg-muted/50 transition-colors group"
                >
                  <span className="text-lg font-semibold pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-accent flex-shrink-0 transition-transform group-hover:scale-110 ${
                      expandedIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-muted-foreground border-t border-border/50 pt-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="mt-16 p-8 rounded-2xl glass text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-4">¿No encontraste tu respuesta?</h2>
            <p className="text-muted-foreground mb-6">
              Nuestro equipo de soporte está aquí para ayudarte. Contáctanos en cualquier momento.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all transform hover:scale-105"
            >
              Contactar Soporte
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
