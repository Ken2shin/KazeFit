'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Brain, Cloud, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const technologies = [
  {
    category: 'Inteligencia Artificial',
    items: [
      { name: 'Google Gemini', description: 'LLM avanzado para razonamiento y generación de atuendos' },
      { name: 'Groq AI', description: 'Inferencia rápida para recomendaciones en tiempo real' },
      { name: 'TensorFlow Lite', description: 'ML en dispositivo para procesamiento rápido' },
      { name: 'Visión por Computadora', description: 'Detección y análisis de ropa' }
    ]
  },
  {
    category: 'Clima y Ambiente',
    items: [
      { name: 'OpenWeather API', description: 'Integración de datos de clima en tiempo real' },
      { name: 'Análisis del Clima', description: 'Evaluación de temperatura, humedad y condiciones' },
      { name: 'Alertas Climáticas', description: 'Notificaciones de tormentas y clima severo' }
    ]
  },
  {
    category: 'Integraciones',
    items: [
      { name: 'API de Pinterest', description: 'Inspiración de moda y descubrimiento de tendencias' },
      { name: 'Firebase', description: 'Infraestructura en la nube y base de datos en tiempo real' },
      { name: 'Almacenamiento en la Nube', description: 'Almacenamiento seguro de imágenes del guardarropa' }
    ]
  }
]

export default function TechnologyPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nuestro Stack Tecnológico</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            KazeFit está construido sobre tecnologías de vanguardia que funcionan juntas para ofrecer recomendaciones de atuendos personalizadas e inteligentes impulsadas por IA, integración del clima y tu estilo único.
          </p>

          {/* Cuadrícula de Tecnología */}
          <div className="space-y-12">
            {technologies.map((section, sectionIndex) => (
              <motion.section
                key={sectionIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-brand/20 to-brand-light/20">
                    {sectionIndex === 0 && <Brain className="w-6 h-6 text-brand" />}
                    {sectionIndex === 1 && <Cloud className="w-6 h-6 text-cool" />}
                    {sectionIndex === 2 && <Zap className="w-6 h-6 text-accent" />}
                  </div>
                  <h2 className="text-2xl font-bold">{section.category}</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {section.items.map((tech, index) => (
                    <motion.div
                      key={index}
                      className="p-6 rounded-2xl glass hover:bg-card transition-all group"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                    >
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">
                        {tech.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{tech.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>

          {/* EdgeRank AI Section */}
          <motion.section
            className="mt-16 p-8 md:p-12 rounded-3xl glass"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Algoritmo EdgeRank AI</h2>
            <p className="text-muted-foreground mb-8">
              Our proprietary EdgeRank AI algorithm powers personalized outfit recommendations by analyzing multiple factors:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Weather Compatibility',
                  description: 'Analyzes temperature, precipitation, and conditions to suggest appropriate clothing'
                },
                {
                  title: 'Occasion Appropriateness',
                  description: 'Considers the event type and formality level for perfect outfit matching'
                },
                {
                  title: 'Color Coordination',
                  description: 'Ensures harmonious color combinations and aesthetic appeal'
                },
                {
                  title: 'Style Consistency',
                  description: 'Learns and respects your personal style preferences over time'
                },
                {
                  title: 'Fabric Suitability',
                  description: 'Recommends materials appropriate for weather and comfort'
                },
                {
                  title: 'Trend Integration',
                  description: 'Incorporates current fashion trends from Pinterest and fashion sources'
                }
              ].map((factor, i) => (
                <motion.div
                  key={i}
                  className="p-4 border border-border/50 rounded-lg"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-semibold mb-2">{factor.title}</h3>
                  <p className="text-sm text-muted-foreground">{factor.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Security Section */}
          <motion.section
            className="mt-16 p-8 md:p-12 rounded-3xl bg-muted/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Security & Privacy</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Data Protection</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ End-to-end encryption for sensitive data</li>
                  <li>✓ Secure authentication with JWT tokens</li>
                  <li>✓ Regular security audits and penetration testing</li>
                  <li>✓ GDPR and CCPA compliance</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Privacy First</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ Minimal data collection</li>
                  <li>✓ User-controlled data sharing</li>
                  <li>✓ Transparent privacy policies</li>
                  <li>✓ Right to deletion and data portability</li>
                </ul>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  )
}
