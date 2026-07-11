'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TermsPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Términos y Condiciones</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Enero 2026</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Aceptación de Términos</h2>
              <p>
                Al acceder y usar KazeFit (&quot;Servicio&quot;), aceptas y acuerdas estar vinculado por y cumplir con estos Términos y Condiciones. Si no estás de acuerdo en cumplir con ninguno de los términos aquí, no debes usar este Servicio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Licencia de Uso</h2>
              <p className="mb-4">
                Se te concede permiso para descargar temporalmente una copia de los materiales (información o software) en KazeFit solo para visualización personal, no comercial y transitoria. Esta es la concesión de una licencia, no una transferencia de título, y bajo esta licencia no puedes:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Modificar o copiar los materiales</li>
                <li>Usar los materiales para cualquier propósito comercial o para cualquier exhibición pública</li>
                <li>Intentar descompilar o aplicar ingeniería inversa a ningún software contenido en KazeFit</li>
                <li>Eliminar ningún copyright u otras notaciones de propiedad</li>
                <li>Transferir los materiales a otra persona o &quot;duplicar&quot; los materiales</li>
                <li>Usar herramientas automatizadas para acceder al Servicio sin autorización</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Derechos de Propiedad Intelectual</h2>
              <p className="mb-4">
                A menos que se indique lo contrario, KazeFit y/o sus licenciantes poseen los derechos de propiedad intelectual de todo el material en KazeFit. Todos los derechos de propiedad intelectual están reservados.
              </p>
              <p>
                Conservas todos los derechos sobre cualquier contenido que cargues, pero le otorgas a KazeFit una licencia mundial, no exclusiva para usar, reproducir, modificar y distribuir tu contenido con los propósitos de proporcionar y mejorar el Servicio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Renuncias</h2>
              <p className="mb-4">
                Los materiales en KazeFit se proporcionan en base &apos;tal como está&apos;. KazeFit no hace garantías, expresas o implícitas, y por este medio renuncia y niega todas las otras garantías incluyendo, sin limitación:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Garantías implícitas de comercialización</li>
                <li>Idoneidad para un propósito particular</li>
                <li>No infracción de derechos de propiedad intelectual</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Limitaciones</h2>
              <p>
                En ningún caso KazeFit o sus proveedores serán responsables por ningún daño (incluyendo, sin limitación, daños por pérdida de datos o ganancias, o debido a interrupción del negocio) que surja del uso o la incapacidad de usar los materiales en KazeFit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Precisión de Materiales</h2>
              <p>
                Los materiales que aparecen en KazeFit podrían incluir errores técnicos, tipográficos o fotográficos. KazeFit no garantiza que ninguno de los materiales en su sitio web sean precisos, completos o actuales.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. Enlaces</h2>
              <p>
                KazeFit no ha revisado todos los sitios vinculados a su sitio web y no es responsable del contenido de ninguno de esos sitios vinculados. La inclusión de cualquier enlace no implica respaldo de KazeFit al sitio. El uso de cualquier sitio web vinculado es bajo el riesgo del usuario.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Modificaciones</h2>
              <p>
                KazeFit puede revisar estos Términos y Condiciones para su sitio web en cualquier momento sin previo aviso. Al usar este sitio web, estás aceptando estar vinculado por la versión entonces vigente de estos Términos y Condiciones.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">9. Ley Aplicable</h2>
              <p>
                Estos Términos y Condiciones se rigen por y se construyen de conformidad con las leyes de Nicaragua, y te sometes irrevocablemente a la jurisdicción exclusiva de los tribunales ubicados en esa ubicación.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">10. Conducta del Usuario</h2>
              <p className="mb-4">Aceptas que no:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Participarás en ninguna conducta que restrinja o inhiba el uso o disfrute del Servicio por parte de alguien</li>
                <li>Publicarás o transmitirás contenido obsceno u ofensivo</li>
                <li>Intentarás obtener acceso no autorizado a áreas restringidas</li>
                <li>Usarás bots, raspadores o herramientas automatizadas para acceder al Servicio</li>
                <li>Aplicarás ingeniería inversa o intentarás descubrir el código fuente</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">11. IA y Generación de Contenido</h2>
              <p className="mb-4">
                KazeFit utiliza inteligencia artificial para generar recomendaciones de atuendos. Estas recomendaciones se proporcionan en base informativa y no deben considerarse como asesoramiento profesional de moda. Reconoces que:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Las recomendaciones de IA pueden no siempre ser precisas</li>
                <li>El Servicio utiliza imágenes de Pinterest y otras fuentes</li>
                <li>Eres responsable de verificar las recomendaciones antes de comprar</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">12. Información de Contacto</h2>
              <p>
                Si tienes preguntas sobre estos Términos y Condiciones, contáctanos en:
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p><strong>Equipo Legal de KazeFit</strong></p>
                <p>Correo: legal@kaze.app</p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
