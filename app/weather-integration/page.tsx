'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles, Cloud, CloudRain, Sun, Wind, Droplets, Eye } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function WeatherIntegrationPage() {
  const [selectedWeather, setSelectedWeather] = useState(0)

  const weatherScenarios = [
    {
      temp: 72,
      condition: 'Parcialmente Nublado',
      humidity: 65,
      windSpeed: 8,
      visibility: 10,
      icon: Cloud,
      outfits: ['Chaqueta ligera con jeans', 'Camiseta casual y pantalones cortos', 'Vestido de verano con cardigan'],
      color: 'from-cool to-cool/60'
    },
    {
      temp: 45,
      condition: 'Lluvia',
      humidity: 90,
      windSpeed: 15,
      visibility: 5,
      icon: CloudRain,
      outfits: ['Chaqueta impermeable y botas', 'Suéter con pantalones de lluvia', 'Atuendo en capas con abrigo'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      temp: 85,
      condition: 'Soleado',
      humidity: 40,
      windSpeed: 5,
      visibility: 10,
      icon: Sun,
      outfits: ['Vestido de verano con sandalias', 'Pantalones cortos ligeros y camiseta', 'Pantalones de lino y blusa ligera'],
      color: 'from-yellow-400 to-orange-500'
    },
  ]

  const current = weatherScenarios[selectedWeather]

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Atuendos Adaptables al Clima</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Mira cómo KazeFit adapta inteligentemente las recomendaciones de atuendos según las condiciones climáticas en tiempo real
          </p>

          {/* Selector de Clima */}
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {weatherScenarios.map((scenario, index) => (
              <motion.button
                key={index}
                onClick={() => setSelectedWeather(index)}
                className={`p-6 rounded-2xl transition-all ${
                  selectedWeather === index
                    ? 'glass bg-card border-2 border-accent'
                    : 'glass hover:bg-card'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <scenario.icon className="w-10 h-10 text-accent mb-3" />
                <p className="font-semibold text-lg">{scenario.temp}°F</p>
                <p className="text-sm text-muted-foreground">{scenario.condition}</p>
              </motion.button>
            ))}
          </div>

          {/* Weather Details */}
          <motion.div
            key={selectedWeather}
            className="mb-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className={`rounded-3xl glass p-12 bg-gradient-to-br ${current.color}/20`}>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-4xl font-bold mb-2">{current.temp}°F</h2>
                  <p className="text-xl text-muted-foreground">{current.condition}</p>
                </div>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <current.icon className="w-20 h-20 text-accent" />
                </motion.div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 rounded-lg glass">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-5 h-5 text-cool" />
                    <p className="text-sm text-muted-foreground">Humedad</p>
                  </div>
                  <p className="text-2xl font-bold">{current.humidity}%</p>
                </div>
                <div className="p-4 rounded-lg glass">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind className="w-5 h-5 text-accent" />
                    <p className="text-sm text-muted-foreground">Velocidad del Viento</p>
                  </div>
                  <p className="text-2xl font-bold">{current.windSpeed} km/h</p>
                </div>
                <div className="p-4 rounded-lg glass">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-5 h-5 text-brand" />
                    <p className="text-sm text-muted-foreground">Visibilidad</p>
                  </div>
                  <p className="text-2xl font-bold">{current.visibility} km</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Recommended Outfits */}
          <motion.div
            key={`outfits-${selectedWeather}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6">Atuendos Recomendados</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {current.outfits.map((outfit, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl glass hover:bg-card transition-all group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-brand/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  >
                    <Sparkles className="w-8 h-8 text-accent" />
                  </motion.div>
                  <p className="font-semibold text-lg mb-2">Atuendo {i + 1}</p>
                  <p className="text-muted-foreground mb-4">{outfit}</p>
                  <motion.button
                    className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-brand/20 to-brand-light/20 text-accent text-sm font-medium hover:from-brand/30 hover:to-brand-light/30 transition-all"
                    whileHover={{ scale: 1.05 }}
                  >
                    Ver Detalles
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* How It Works */}
          <motion.section
            className="mt-16 p-12 rounded-3xl glass"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8">Cómo Funciona la Integración del Clima</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: '1',
                  title: 'Detección de Ubicación',
                  description: 'KazeFit obtiene tu ubicación actual con tu permiso'
                },
                {
                  step: '2',
                  title: 'Obtención del Clima',
                  description: 'Datos de clima en tiempo real de OpenWeather API'
                },
                {
                  step: '3',
                  title: 'Análisis',
                  description: 'La IA analiza temperatura, humedad, viento y condiciones'
                },
                {
                  step: '4',
                  title: 'Recomendaciones',
                  description: 'Obtén sugerencias de atuendos perfectos para el clima'
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-white font-bold mb-3">
                    {item.step}
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Características */}
          <motion.section
            className="mt-16 bg-muted/10 p-12 rounded-3xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8">Características de Adaptación al Clima</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Conciencia de Temperatura',
                  description: 'Sugiere automáticamente capas de ropa apropiadas para la temperatura actual'
                },
                {
                  title: 'Alertas de Precipitación',
                  description: 'Obtén recomendaciones de atuendos impermeables cuando lluvia está pronosticada'
                },
                {
                  title: 'Consideración del Viento',
                  description: 'Toma en cuenta velocidades del viento para sugerir estilos de ropa adecuados'
                },
                {
                  title: 'Actualizaciones en Tiempo Real',
                  description: 'Monitorea continuamente cambios climáticos y actualiza recomendaciones durante el día'
                }
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-2xl glass">
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  )
}
