'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Brain, Zap, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function EdgeRankAIPage() {
  const factors = [
    {
      name: 'Weather Compatibility',
      description: 'Analyzes temperature, humidity, precipitation and wind conditions',
      weight: 25,
      icon: '🌤️'
    },
    {
      name: 'Occasion Appropriateness',
      description: 'Considers the event type and formality level for perfect matching',
      weight: 20,
      icon: '📅'
    },
    {
      name: 'Color Coordination',
      description: 'Ensures harmonious color combinations and aesthetic appeal',
      weight: 15,
      icon: '🎨'
    },
    {
      name: 'Style Consistency',
      description: 'Learns and respects your personal style preferences over time',
      weight: 20,
      icon: '✨'
    },
    {
      name: 'Fabric Suitability',
      description: 'Recommends materials appropriate for weather and comfort',
      weight: 10,
      icon: '🧵'
    },
    {
      name: 'Trend Integration',
      description: 'Incorporates current fashion trends from Pinterest and sources',
      weight: 10,
      icon: '📊'
    }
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Algoritmo EdgeRank AI</h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
            KazeFit&apos;s proprietary EdgeRank AI algorithm powers intelligent outfit recommendations by analyzing and weighing multiple factors to create perfect combinations every single time.
          </p>

          {/* Algorithm Overview */}
          <motion.div
            className="mb-16 p-12 rounded-3xl glass"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-lg bg-gradient-to-br from-brand/20 to-brand-light/20">
                <Brain className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-3xl font-bold">How EdgeRank Works</h2>
            </div>

            <p className="text-muted-foreground mb-8">
              EdgeRank AI uses machine learning to analyze your wardrobe, preferences, and environmental factors to create personalized outfit recommendations. The algorithm continuously learns from your feedback to improve accuracy over time.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Core Components</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Machine Learning Models</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Computer Vision Analysis</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>User Preference Tracking</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">✓</span>
                    <span>Real-Time Data Integration</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Advanced Características</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-accent">⚡</span>
                    <span>Instant Recommendations</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">⚡</span>
                    <span>Personalization Learning</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">⚡</span>
                    <span>Trend Integration</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">⚡</span>
                    <span>Quality Ranking</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Ranking Factors */}
          <h2 className="text-3xl font-bold mb-8">Ranking Factors</h2>

          <div className="space-y-4 mb-12">
            {factors.map((factor, i) => (
              <motion.div
                key={i}
                className="group relative overflow-hidden rounded-2xl glass p-6 hover:bg-card transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                {/* Progress Bar Volverground */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-brand/10 to-brand-light/10 origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: factor.weight / 100 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                />

                <div className="relative flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="text-2xl">{factor.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{factor.name}</h3>
                      <p className="text-sm text-muted-foreground">{factor.description}</p>
                    </div>
                  </div>
                  <motion.div
                    className="text-2xl font-bold text-accent"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                  >
                    {factor.weight}%
                  </motion.div>
                </div>

                {/* Visual Weight Bar */}
                <div className="relative h-1 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand to-brand-light rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${factor.weight}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Weight Visualization */}
          <motion.div
            className="mb-12 p-8 rounded-2xl glass text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground mb-2">Total Algorithm Weight</p>
            <motion.p
              className="text-5xl font-bold bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              100%
            </motion.p>
          </motion.div>

          {/* Algorithm Process */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Algorithm Process</h2>

            <div className="space-y-4">
              {[
                {
                  title: 'Input Analysis',
                  description: 'System collects wardrobe data, weather info, personal preferences, and occasion details'
                },
                {
                  title: 'Feature Extraction',
                  description: 'AI extracts colors, styles, fabrics, and other attributes from clothing items'
                },
                {
                  title: 'Combination Generation',
                  description: 'Algorithm generates multiple outfit combinations using deep learning models'
                },
                {
                  title: 'Ranking Calculation',
                  description: 'EdgeRank scores each combination based on all ranking factors'
                },
                {
                  title: 'Quality Filtering',
                  description: 'Top-ranked combinations are validated and presented to the user'
                },
                {
                  title: 'Feedback Learning',
                  description: 'System learns from user feedback to improve future recommendations'
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  className="flex gap-6 p-6 rounded-2xl glass hover:bg-card transition-colors group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {i + 1}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Benefits */}
          <motion.section
            className="p-12 rounded-3xl bg-muted/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-8">Benefits of EdgeRank AI</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: Zap,
                  title: 'Instant Personalization',
                  description: 'Get recommendations tailored specifically to your style within seconds'
                },
                {
                  icon: Brain,
                  title: 'Continuous Learning',
                  description: 'The algorithm improves with every interaction and preference you provide'
                },
                {
                  icon: BarChart3,
                  title: 'Data-Driven',
                  description: 'Every recommendation is backed by intelligent analysis of multiple factors'
                },
                {
                  icon: Sparkles,
                  title: 'Always Fresh',
                  description: 'Combines your preferences with current trends and weather conditions'
                }
              ].map((benefit, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl glass group hover:bg-card transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <benefit.icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  )
}
