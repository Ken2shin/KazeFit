'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const sections = [
  {
    title: 'Core Experience',
    description: 'Discover the main features that make KazeFit special',
    items: [
      { name: 'Características', href: '/features', description: 'All powerful features' },
      { name: 'Tecnología', href: '/technology', description: 'Our tech stack' },
      { name: 'Acerca de Us', href: '/about', description: 'Our story' }
    ]
  },
  {
    title: 'Advanced Tecnología',
    description: 'Explore our cutting-edge AI and integrations',
    items: [
      { name: 'EdgeRank AI', href: '/edgerank-ai', description: 'Smart algorithm' },
      { name: 'Weather Integration', href: '/weather-integration', description: 'Climate adaptation' },
      { name: 'Integración con Pinterest', href: '/pinterest-integration', description: 'Descubrimiento de tendencias' }
    ]
  },
  {
    title: 'Visual Showcase',
    description: 'See our beautiful UI and interactive components',
    items: [
      { name: 'UI Components', href: '/ui-components', description: 'Design showcase' },
      { name: 'Interactive Demo', href: '/showcase', description: 'Premium effects' },
      { name: 'Preguntas', href: '/faq', description: 'Questions answered' }
    ]
  },
  {
    title: 'Legal & Support',
    description: 'Important policies and support information',
    items: [
      { name: 'Política de Privacidad', href: '/privacy', description: 'Your data protection' },
      { name: 'Terms & Conditions', href: '/terms', description: 'Usage terms' },
      { name: 'Contacto Us', href: '/contact', description: 'Get in touch' }
    ]
  }
]

export default function ExplorePage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore KazeFit</h1>
          <p className="text-lg text-muted-foreground mb-16">
            Discover all the pages and features that make KazeFit the ultimate AI-powered fashion companion
          </p>

          {/* Sections Grid */}
          <div className="space-y-12">
            {sections.map((section, sectionIndex) => (
              <motion.section
                key={sectionIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">{section.title}</h2>
                  <p className="text-muted-foreground">{section.description}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {section.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: itemIndex * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <Link href={item.href}>
                        <motion.div
                          className="h-full p-6 rounded-2xl glass hover:bg-card transition-all group cursor-pointer"
                          whileHover={{ y: -5 }}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                                {item.name}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {item.description}
                              </p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>

          {/* Statistics */}
          <motion.section
            className="mt-20 p-12 rounded-3xl glass"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-8">KazeFit by the Numbers</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { number: '20+', label: 'Pages' },
                { number: '100%', label: 'Mobile Ready' },
                { number: '3', label: 'AI Models' },
                { number: '∞', label: 'Possibilities' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="text-center p-4 rounded-lg hover:bg-card/50 transition-colors"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.p
                    className="text-3xl font-bold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  >
                    {stat.number}
                  </motion.p>
                  <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Featured Experiences */}
          <motion.section
            className="mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-8">Featured Experiences</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: '✨',
                  title: 'Premium UI Showcase',
                  description: 'Experience beautiful glassmorphism effects and smooth animations',
                  link: '/ui-components'
                },
                {
                  icon: '🎬',
                  title: 'Interactive Demo',
                  description: 'See KazeFit in action with interactive components and effects',
                  link: '/showcase'
                }
              ].map((exp, i) => (
                <Link key={i} href={exp.link}>
                  <motion.div
                    className="h-full p-8 rounded-2xl glass hover:bg-card transition-all group"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-3xl mb-3">{exp.icon}</p>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    <p className="text-sm text-accent font-semibold flex items-center gap-2">
                      Explore <ChevronRight className="w-4 h-4" />
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.section>

          {/* CTA */}
          <motion.section
            className="mt-16 p-12 rounded-3xl glass text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Style?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of users discovering their perfect outfits with KazeFit
            </p>
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download KazeFit Now
            </motion.button>
          </motion.section>
        </motion.div>
      </main>
    </div>
  )
}
