'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CookiesPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Política de Cookies</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Enero 2026</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. ¿Qué son las Cookies?</h2>
              <p>
                Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas nuestro sitio web o aplicación. Se utilizan ampliamente para que los sitios web y aplicaciones funcionen de manera más eficiente, así como para proporcionar información a los propietarios del sitio o aplicación.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Cómo Usamos las Cookies</h2>
              <p className="mb-4">KazeFit utiliza cookies para los siguientes propósitos:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Cookies Esenciales:</strong> Requeridas para funcionalidad básica</li>
                <li><strong>Cookies de Rendimiento:</strong> Nos ayudan a entender cómo usas nuestros servicios</li>
                <li><strong>Cookies de Funcionalidad:</strong> Recuerdan tus preferencias y configuración</li>
                <li><strong>Cookies de Orientación/Publicidad:</strong> Se utilizan para servir contenido relevante</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Tipos de Cookies que Usamos</h2>
              
              <h3 className="text-xl font-semibold mb-3">3.1 Cookies de Sesión</h3>
              <p>
                Estas cookies son temporales y se eliminan una vez que cierras tu navegador. Ayudan a mantener tu sesión y preferencias durante tu visita.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Cookies Persistentes</h3>
              <p>
                Estas cookies permanecen en tu dispositivo durante un período especificado. Nos ayudan a recordar tus preferencias y proporcionar experiencias personalizadas.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">3.3 Cookies de Terceros</h3>
              <p>
                Establecidas por KazeFit directamente para mejorar tu experiencia y proporcionar funcionalidad esencial.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">3.4 Cookies de Terceros</h3>
              <p>
                Establecidas por nuestros socios para análisis, publicidad y otros propósitos. Incluyen cookies de Google Analytics, Firebase y otros proveedores de servicios.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Cookies Específicas que Usamos</h2>
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="font-semibold">Session ID Cookie</p>
                  <p className="text-sm text-muted-foreground mt-1">Used to maintain your login session and security</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="font-semibold">Theme Preference Cookie</p>
                  <p className="text-sm text-muted-foreground mt-1">Remembers your light/dark mode preference</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="font-semibold">Analytics Cookie</p>
                  <p className="text-sm text-muted-foreground mt-1">Google Analytics to understand usage patterns</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="font-semibold">Pinterest Tracking Cookie</p>
                  <p className="text-sm text-muted-foreground mt-1">For Pinterest API integration functionality</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Your Cookie Choices</h2>
              <p className="mb-4">
                You have the right to accept or decline cookies. You can manage your cookie preferences through:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Browser settings (most browsers allow you to refuse cookies)</li>
                <li>Cookie consent tools on our website</li>
                <li>Your KazeFit account settings</li>
                <li>Opting out of marketing communications</li>
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Note: Disabling certain cookies may affect the functionality of our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Third-Party Services</h2>
              <p className="mb-4">
                We use the following third-party services that may set cookies:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Google Analytics</li>
                <li>Firebase</li>
                <li>Pinterest</li>
                <li>Vercel Analytics</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. GDPR Compliance</h2>
              <p>
                For EU residents, we comply with GDPR cookie regulations. We obtain your explicit consent before setting non-essential cookies and provide clear information about how cookies are used.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Contacto Us</h2>
              <p>
                If you have questions about our use of cookies, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p><strong>KazeFit Privacy Team</strong></p>
                <p>Email: privacy@kaze.app</p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
