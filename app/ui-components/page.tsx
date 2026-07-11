'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Moon, Sun, Code } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function UIComponentsPage() {
  const [isDark, setIsDark] = useState(true)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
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
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-sm hover:text-accent transition-colors">
              <ArrowLeft className="w-4 h-4" /> Volver Inicio
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Premium UI Components</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Showcase of KazeFit&apos;s beautiful glassmorphism, 3D effects, and smooth animations
          </p>

          {/* Glassmorphism Cards */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Glassmorphism Effects</h2>
            <motion.div
              className="grid md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  {/* Volverground */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/30 via-transparent to-accent/30" />

                  {/* Glass Effect */}
                  <div className="absolute inset-0 glass group-hover:bg-card/60 transition-all duration-300" />

                  {/* Content */}
                  <div className="relative h-full p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Glass Card {i}</h3>
                      <p className="text-sm text-muted-foreground">
                        Beautiful glassmorphism with backdrop blur and transparency
                      </p>
                    </div>

                    {/* Animated Icon */}
                    <motion.div
                      className="w-12 h-12 rounded-lg bg-gradient-to-br from-brand/40 to-brand-light/40 flex items-center justify-center"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, linear: true }}
                    >
                      <Sparkles className="w-6 h-6 text-accent" />
                    </motion.div>
                  </div>

                  {/* Border Glow */}
                  <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent/50 transition-colors duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Animated Buttons */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Interactive Buttons</h2>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { label: 'Primary', color: 'from-brand to-brand-light' },
                { label: 'Secondary', color: 'from-cool to-cool/60' },
                { label: 'Accent', color: 'from-accent to-accent/60' },
                { label: 'Ghost', color: 'glass' },
              ].map((btn, i) => (
                <motion.button
                  key={i}
                  className={`px-6 py-3 rounded-lg font-semibold text-white transition-all ${
                    btn.color === 'glass'
                      ? 'glass hover:bg-muted'
                      : `bg-gradient-to-r ${btn.color} hover:shadow-soft-lg`
                  }`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {btn.label}
                </motion.button>
              ))}
            </motion.div>
          </section>

          {/* Gradient Text */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Typography Effects</h2>
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                className="p-8 rounded-2xl glass"
                variants={itemVariants}
              >
                <p className="text-2xl font-bold bg-gradient-to-r from-brand via-brand-light to-accent bg-clip-text text-transparent">
                  Gradient Text Heading
                </p>
                <p className="text-muted-foreground mt-2">Perfect for standout typography</p>
              </motion.div>

              <motion.div
                className="p-8 rounded-2xl glass"
                variants={itemVariants}
              >
                <motion.p
                  className="text-2xl font-bold"
                  animate={{
                    backgroundImage: [
                      'linear-gradient(90deg, #8B5CF6 0%, #EC4899 50%, #8B5CF6 100%)',
                      'linear-gradient(90deg, #EC4899 0%, #8B5CF6 50%, #EC4899 100%)',
                    ],
                    backgroundPosition: ['0% center', '100% center'],
                    backgroundSize: ['200% 200%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{
                    WebkitVolvergroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  } as any}
                >
                  Animated Gradient Text
                </motion.p>
                <p className="text-muted-foreground mt-2">Flowing gradient animation</p>
              </motion.div>
            </motion.div>
          </section>

          {/* Floating Cards */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Floating Animations</h2>
            <div className="relative h-80 rounded-2xl glass overflow-hidden">
              <motion.div
                className="absolute top-8 left-8 w-24 h-24 rounded-2xl glass p-4 flex items-center justify-center"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="w-12 h-12 text-brand" />
              </motion.div>

              <motion.div
                className="absolute bottom-12 right-8 w-24 h-24 rounded-full glass p-4 flex items-center justify-center"
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, -5, 5, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              >
                <Code className="w-12 h-12 text-accent" />
              </motion.div>

              <motion.div
                className="absolute top-1/2 left-1/2 w-32 h-32 rounded-2xl glass transform -translate-x-1/2 -translate-y-1/2 p-4 flex items-center justify-center flex-col"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <p className="text-xs text-muted-foreground">Floating Elements</p>
                <p className="text-2xl font-bold">✨</p>
              </motion.div>
            </div>
          </section>

          {/* Progress Indicators */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Progress Indicators</h2>
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[25, 50, 75, 100].map((progress, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl glass"
                  variants={itemVariants}
                >
                  <div className="flex justify-between mb-2">
                    <p className="text-sm font-semibold">Progress {progress}%</p>
                    <span className="text-sm text-muted-foreground">{progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-brand to-brand-light"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${progress}%` }}
                      transition={{ delay: i * 0.1, duration: 0.8 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Staggered List */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Staggered Animations</h2>
            <motion.div
              className="space-y-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  className="p-4 rounded-lg glass hover:bg-card transition-colors cursor-pointer flex items-center gap-3"
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                >
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <p>Staggered animation item {i}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Call to Action */}
          <motion.section
            className="p-12 rounded-3xl glass text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-4">Experience KazeFit Today</h2>
            <p className="text-muted-foreground mb-8">
              Discover how beautiful design meets powerful AI for the ultimate fashion experience
            </p>
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-brand to-brand-light text-white rounded-lg font-semibold hover:shadow-soft-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download KazeFit
            </motion.button>
          </motion.section>
        </motion.div>
      </main>
    </div>
  )
}
