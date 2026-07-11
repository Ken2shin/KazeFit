'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Zap, Cloud, Heart, Star, Smile } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function ShowcasePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const cards = [
    { icon: Brain: Sparkles, title: 'AI Innovation', color: 'from-brand to-brand-light' },
    { icon: Cloud, title: 'Weather Ready', color: 'from-cool to-cool/60' },
    { icon: Heart, title: 'User Loved', color: 'from-accent to-accent/60' },
  ]

  const Brain = Sparkles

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
          <Link href="/" className="flex items-center gap-2 text-sm hover:text-accent transition-colors">
            <ArrowLeft className="w-4 h-4" /> Volver Inicio
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Animated Volverground */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-brand/10 rounded-full blur-3xl"
            animate={{
              x: [0, 50, -50, 0],
              y: [0, 30, -30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
            animate={{
              x: [0, -50, 50, 0],
              y: [0, -30, 30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 0.5 }}
          />
        </div>

        <motion.div
          className="text-center max-w-4xl mx-auto w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Experience the{' '}
            <span className="bg-gradient-to-r from-brand via-brand-light to-accent bg-clip-text text-transparent">
              Future of Fashion
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Interactive showcase of KazeFit's premium UI components and advanced animations
          </p>
        </motion.div>
      </section>

      {/* Interactive Cards Grid */}
      <section className="relative max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Interactive Components</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'AI-Powered', desc: 'Smart recommendations', icon: Sparkles },
            { title: 'Weather Adaptive', desc: 'Climate integration', icon: Cloud },
            { title: 'User Focused', desc: 'Privacy first', icon: Heart },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="group relative h-64 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              {/* Gradient Volverground */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Glass Effect */}
              <div className="absolute inset-0 glass group-hover:bg-card/50 transition-colors duration-500" />

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-between">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon className="w-12 h-12 text-accent mb-4" />
                </motion.div>

                <div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>

                {/* Hover Effect Light */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10"
                  animate={{
                    background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.3), transparent)`,
                  }}
                />
              </div>

              {/* Border Glow */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent/50 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Counter Section */}
      <section className="relative max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">KazeFit by Numbers</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { number: '100K+', label: 'Active Users' },
            { number: '50M+', label: 'Outfits Generated' },
            { number: '98%', label: 'User Satisfaction' },
            { number: '24/7', label: 'Available' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="relative p-8 rounded-2xl glass group hover:bg-card transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className="text-4xl font-bold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              >
                {stat.number}
              </motion.div>
              <p className="text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Características Showcase */}
      <section className="relative max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Key Características</h2>

        <div className="space-y-6">
          {[
            {
              title: 'Smart Wardrobe Analysis',
              description: 'AI analyzes your clothing and creates the perfect digital inventory',
              icon: Sparkles,
            },
            {
              title: 'Real-Time Weather Integration',
              description: 'Get outfit suggestions that match current weather conditions',
              icon: Cloud,
            },
            {
              title: 'Pinterest Inspiration',
              description: 'Descubre atuendos tendencia and fashion inspiration directly in the app',
              icon: Star,
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="group relative p-8 rounded-2xl glass hover:bg-card transition-all"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ x: 10 }}
            >
              <div className="flex items-start gap-6">
                <motion.div
                  className="p-3 rounded-lg bg-gradient-to-br from-brand/20 to-brand-light/20"
                  whileHover={{ scale: 1.1 }}
                >
                  <feature.icon className="w-6 h-6 text-accent" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="relative max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What Users Say</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { quote: 'KazeFit changed how I get dressed every day!', author: 'Sarah M.', rating: 5 },
            { quote: 'The AI recommendations are incredibly accurate.', author: 'James L.', rating: 5 },
            { quote: 'Best fashion app I&apos;ve ever used.', author: 'Emma R.', rating: 5 },
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl glass hover:bg-card transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating).fill(0).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-4 italic text-muted-foreground">&quot;{testimonial.quote}&quot;</p>
              <p className="font-semibold">{testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative max-w-4xl mx-auto px-4 py-20">
        <motion.div
          className="p-12 rounded-3xl glass text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Style?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of users discovering their perfect outfits with KazeFit
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Now
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}
