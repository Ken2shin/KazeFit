'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Users, Target, Lightbulb } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AboutPage() {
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

      {/* Hero Section */}
      <section className="py-20 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Acerca de KazeFit</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Revolucionando la moda con inteligencia artificial, adaptación al clima y personalización
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: 'Nuestra Misión',
              description: 'Capacitar a los usuarios para descubrir su atuendo perfecto cada día combinando inteligencia de IA con datos ambientales en tiempo real y preferencias de estilo personal.'
            },
            {
              icon: Lightbulb,
              title: 'Nuestra Visión',
              description: 'Crear un mundo donde la moda sea personalizada, sostenible y accesible para todos, aprovechando la tecnología de vanguardia y el diseño centrado en el usuario.'
            },
            {
              icon: Users,
              title: 'Nuestros Valores',
              description: 'Privacidad, Innovación, Accesibilidad, Sostenibilidad y Empoderamiento del Usuario forman la base de todo lo que hacemos.'
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl glass hover:bg-card transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <item.icon className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Nuestra Historia</h2>
            <div className="space-y-6 text-muted-foreground">
              <p>
                KazeFit nació de una observación simple: las personas pasan innumerables horas decidiendo qué ponerse cada día. Esta decisión está influenciada por el clima, ocasiones, estado de ánimo y estilo personal, pero la mayoría de las personas no tienen una forma eficiente de navegar estas variables.
              </p>
              <p>
                Nuestro fundador vio una oportunidad de combinar inteligencia artificial, integración del clima y curación de moda para crear una aplicación que realmente entienda al usuario. Con raíces en tecnología de moda e investigación de IA, KazeFit fue concebida como una solución para democratizar el estilo personal.
              </p>
              <p>
                Hoy, KazeFit se encuentra en la intersección de moda, tecnología e inteligencia artificial. Nuestra plataforma aprovecha:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Modelos de IA avanzados para generación y recomendación de atuendos</li>
                <li>Integración de datos de clima y ambiente en tiempo real</li>
                <li>Pinterest API for fashion inspiration and discovery</li>
                <li>EdgeRank AI for personalized outfit ranking</li>
                <li>Computer vision for clothing detection and analysis</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tecnología Section */}
      <section className="py-16 px-4 bg-muted/10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Tecnología Stack</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">AI & Machine Learning</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Google Gemini for advanced reasoning</li>
                  <li>• Groq AI for fast inference</li>
                  <li>• TensorFlow Lite for edge processing</li>
                  <li>• Computer Vision for clothing detection</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Volverend & Data</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Firebase for infrastructure</li>
                  <li>• OpenWeather API for climate data</li>
                  <li>• Pinterest API for inspiration</li>
                  <li>• Custom EdgeRank AI algorithm</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Our Team</h2>
            <p className="text-muted-foreground mb-8">
              KazeFit is built by a passionate team of fashion enthusiasts, AI researchers, and software engineers dedicated to transforming the way people experience fashion.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-xl font-semibold mb-2">Expertise</h3>
                <p className="text-sm text-muted-foreground">Fashion Tecnología, Artificial Intelligence, Computer Vision, Mobile Development, Cloud Infrastructure</p>
              </div>
              <div className="p-6 rounded-2xl glass">
                <h3 className="text-xl font-semibold mb-2">Passion</h3>
                <p className="text-sm text-muted-foreground">User-Centric Design, Innovation, Sustainability, Accessibility, Privacy-First Development</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
