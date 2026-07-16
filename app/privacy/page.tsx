'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function PrivacyPage() {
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

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Política de Privacidad</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Enero 2026</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Introducción</h2>
              <p>
                KazeFit (&quot;nosotros,&quot; &quot;nuestro,&quot; &quot;la Empresa&quot;) respeta tu privacidad. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y protegemos tu información cuando usas nuestra aplicación móvil y sitio web (colectivamente, el &quot;Servicio&quot;).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Información que Recopilamos</h2>
              <h3 className="text-xl font-semibold mb-3">2.1 Información Recopilada Automáticamente</h3>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Información del dispositivo (modelo, SO, identificadores únicos)</li>
                <li>Datos de registro (dirección IP, tiempos de acceso, páginas visualizadas)</li>
                <li>Datos de ubicación (cuando se permite)</li>
                <li>Patrones de uso e interacciones</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">2.2 Información que Proporcionas</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Información de cuenta (correo electrónico, contraseña, datos de perfil)</li>
                <li>Fotos del guardarropa y descripciones</li>
                <li>Preferencias e información de estilo</li>
                <li>Datos de comunicación</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Cómo Usamos tu Información</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Proporcionar y mejorar nuestro Servicio</li>
                <li>Generar recomendaciones de atuendos personalizadas</li>
                <li>Procesar datos de clima y ambiente</li>
                <li>Integrar con servicios de Pinterest</li>
                <li>Comunicarnos contigo sobre actualizaciones y características</li>
                <li>Análisis y optimización del servicio</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Servicios de Terceros</h2>
              <p className="mb-4">
                Utilizamos los siguientes servicios de terceros, que pueden recopilar y procesar tus datos:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>API de Pinterest:</strong> Para inspiración e integración de atuendos</li>
                <li><strong>Google Gemini AI:</strong> Para recomendaciones de atuendos</li>
                <li><strong>Groq AI:</strong> Para análisis y procesamiento de imágenes</li>
                <li><strong>API de OpenWeather:</strong> Para datos de clima en tiempo real</li>
                <li><strong>Firebase:</strong> Para infraestructura de backend</li>
              </ul>
              <p>
                Cada servicio tiene su propia política de privacidad que deberías revisar.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Seguridad de Datos</h2>
              <p>
                Implementamos medidas de seguridad estándar de la industria, incluida encriptación, autenticación segura y auditorías de seguridad regulares. Sin embargo, ningún método de transmisión por Internet es 100% seguro.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Tus Derechos</h2>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Acceso:</strong> Tienes el derecho de acceder a tus datos personales</li>
                <li><strong>Corrección:</strong> Puedes solicitar correcciones a datos inexactos</li>
                <li><strong>Eliminación:</strong> Puedes solicitar la eliminación de tus datos (derecho al olvido)</li>
                <li><strong>Portabilidad:</strong> Puedes solicitar tus datos en formato portable</li>
                <li><strong>Exclusión:</strong> Puedes optar por no participar en ciertas actividades de procesamiento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. Transferencias Internacionales de Datos</h2>
              <p>
                Tus datos pueden ser transferidos y procesados en países distintos al de tu residencia. Aseguramos una protección de datos adecuada mediante Cláusulas Contractuales Estándar y mecanismos similares.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Privacidad de Menores</h2>
              <p>
                KazeFit no está destinada a usuarios menores de 13 años. No recopilamos conocidamente información de menores de 13 años. Si nos percatamos de tal recopilación, eliminaremos esta información inmediatamente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">9. Cumplimiento GDPR</h2>
              <p className="mb-4">
                Para residentes de la Unión Europea, procesamos tus datos de conformidad con el GDPR:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Base legal para el procesamiento</li>
                <li>Contacto del Oficial de Protección de Datos</li>
                <li>Derecho a presentar reclamaciones ante autoridades supervisoras</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">10. Contáctanos</h2>
              <p>
                Si tienes preguntas sobre esta Política de Privacidad o nuestras prácticas de privacidad, contáctanos en:
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p><strong>Equipo de Privacidad de KazeFit</strong></p>
                <p>Correo: emanuel.martinez24@est.unanleon.edu.ni</p>
                <p>Dirección: Leon, Nicaragua</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">11. Actualizaciones de Política</h2>
              <p>
                Podemos actualizar esta Política de Privacidad de vez en cuando. Te notificaremos de cambios materiales actualizando la fecha de &quot;Última actualización&quot; en la parte superior de esta página.
              </p>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
