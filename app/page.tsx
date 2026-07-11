'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Cloud, Zap, Heart, Sparkles, Menu, X } from 'lucide-react'
import { useState } from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export default function Inicio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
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

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm hover:text-accent transition-colors">
              Características
            </Link>
            <Link href="/technology" className="text-sm hover:text-accent transition-colors">
              Tecnología
            </Link>
            <Link href="/about" className="text-sm hover:text-accent transition-colors">
              Acerca de
            </Link>
            <a href="#faq" className="text-sm hover:text-accent transition-colors">
              Preguntas
            </a>
            <Link href="/contact" className="text-sm hover:text-accent transition-colors">
              Contacto
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a href="/apk/KazeFit.apk" download className="hidden sm:block px-6 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-light transition-colors">
              Descargar APK
            </a>
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="px-4 py-4 space-y-3">
              <Link href="/features" className="block py-2 text-sm hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Características
              </Link>
              <Link href="/technology" className="block py-2 text-sm hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Tecnología
              </Link>
              <Link href="/about" className="block py-2 text-sm hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Acerca de
              </Link>
              <Link href="/faq" className="block py-2 text-sm hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Preguntas
              </Link>
              <Link href="/contact" className="block py-2 text-sm hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Contacto
              </Link>
              <a href="/apk/KazeFit.apk" download className="w-full block px-6 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-light transition-colors text-center">
                Descargar APK
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 py-20">
        {/* Volverground Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.7s' }} />
        </div>

        <motion.div
          className="text-center max-w-4xl mx-auto w-full"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <div className="inline-block px-4 py-2 rounded-full glass mb-6">
              <span className="text-sm font-medium flex items-center gap-2 whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-brand" />
                Potenciado por IA y Clima
              </span>
            </div>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Tu{' '}
            <span className="bg-gradient-to-r from-brand via-brand-light to-accent bg-clip-text text-transparent">
              Atuendo Perfecto
            </span>
            {' '}Te Espera
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto px-4"
          >
            Descubre recomendaciones personalizadas de atuendos impulsadas por inteligencia artificial, clima en tiempo real y tu estilo único. Transforma cómo te vistes cada día.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <a href="/apk/KazeFit.apk" download className="px-8 py-4 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Descargar Ahora <ArrowRight className="w-5 h-5" />
            </a>
            <button className="px-8 py-4 glass text-foreground rounded-lg font-semibold hover:bg-muted transition-all">
              Saber Más
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Cards */}
        <motion.div
          className="absolute top-20 left-4 sm:left-10 w-32 h-40 rounded-2xl glass p-4 shadow-soft-lg flex-col justify-between hidden sm:flex"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ y: -10 }}
        >
          <Cloud className="w-6 h-6 text-cool" />
          <div>
            <p className="text-2xl font-bold">22°C</p>
            <p className="text-sm text-muted-foreground">Parcialmente Nublado</p>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-4 sm:right-10 w-32 h-40 rounded-2xl glass p-4 shadow-soft-lg flex-col justify-between hidden sm:flex"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ y: -10 }}
        >
          <Heart className="w-6 h-6 text-accent" />
          <div>
            <p className="text-2xl font-bold">4.8★</p>
            <p className="text-sm text-muted-foreground">Calificación de Usuarios</p>
          </div>
        </motion.div>
      </section>

      {/* Características Section */}
      <section id="features" className="py-16 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Características Inteligentes</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Experimenta el futuro de la moda con recomendaciones impulsadas por IA que te entienden
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Zap,
                title: 'Generador de Atuendos',
                description: 'IA crea combinaciones personalizadas basadas en clima, ocasión y tu guardarropa',
              },
              {
                icon: Cloud,
                title: 'Adaptable al Clima',
                description: 'Integración de clima en tiempo real para recomendaciones perfectas en cualquier condición',
              },
              {
                icon: Heart,
                title: 'Integración con Pinterest',
                description: 'Descubre inspiración en Pinterest mientras construyes tu guardarropa digital perfecto',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="group p-6 rounded-2xl glass hover:bg-card transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <feature.icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 px-4">
        <motion.div
          className="max-w-4xl mx-auto rounded-3xl glass p-8 sm:p-12 text-center shadow-soft-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">¿Listo para Transformar tu Estilo?</h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-8">
            Únete a miles de usuarios descubriendo sus atuendos perfectos con KazeFit
          </p>
          <a href="/apk/KazeFit.apk" download className="inline-block px-8 py-4 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all transform hover:scale-105">
            Descargar KazeFit Ahora
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-semibold mb-4">KazeFit</h4>
            <p className="text-sm text-muted-foreground">Moda inteligente impulsada por IA para ti</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Producto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/features" className="hover:text-foreground transition">Características</Link></li>
              <li><Link href="/technology" className="hover:text-foreground transition">Tecnología</Link></li>
              <li><Link href="/faq" className="hover:text-foreground transition">Preguntas</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground transition">Acerca de</Link></li>
              <li><Link href="/features" className="hover:text-foreground transition">Características</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition">Contactoo</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/privacy" className="hover:text-foreground transition">Privacidad</Link></li>
              <li><Link href="/terms" className="hover:text-foreground transition">Términos</Link></li>
              <li><Link href="/cookies" className="hover:text-foreground transition">Cookies</Link></li>
              <li><Link href="/legal" className="hover:text-foreground transition">Aviso Legal</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 KazeFit. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
