'use client'

import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LegalPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Legal Notice</h1>
          <p className="text-muted-foreground mb-8">Last updated: January 2026</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Company Information</h2>
              <div className="p-6 rounded-lg bg-muted/20">
                <p className="font-semibold mb-2">KazeFit Inc.</p>
                <p className="text-muted-foreground text-sm">An AI-powered fashion technology company</p>
                <p className="text-muted-foreground text-sm mt-2">Registration Number: [To be provided]</p>
                <p className="text-muted-foreground text-sm">Jurisdiction: Nicaragua</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Contacto Information</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Email: info@kaze.app</li>
                <li>Support: support@kaze.app</li>
                <li>Legal: legal@kaze.app</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Intellectual Property Rights</h2>
              <p className="mb-4">
                All content on KazeFit, including text, graphics, logos, images, and software, is the property of KazeFit or its content suppliers and is protected by international copyright laws.
              </p>
              <p>
                The KazeFit name, logo, and all related product and service names are registered trademarks of KazeFit Inc.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Disclaimer of Warranties</h2>
              <p className="mb-4">
                KazeFit provides its services on an &quot;as is&quot; and &quot;as available&quot; basis. We do not warrant that the service will be uninterrupted or error-free.
              </p>
              <p>
                Outfit recommendations are provided for informational purposes and should not be considered professional fashion advice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, KazeFit shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Third-Party Content</h2>
              <p className="mb-4">
                KazeFit includes content from third-party sources, including Pinterest. We are not responsible for the accuracy or quality of this content.
              </p>
              <p>
                Users are responsible for verifying all information and respecting intellectual property rights of third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. Changes to Service</h2>
              <p>
                KazeFit reserves the right to modify, suspend, or discontinue any part of the service at any time, with or without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Governing Law & Jurisdiction</h2>
              <p>
                This Legal Notice and all related documents are governed by the laws of Nicaragua. Users consent to the exclusive jurisdiction of the courts in Nicaragua.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">9. AI Disclaimer</h2>
              <p className="mb-4">
                KazeFit uses artificial intelligence to generate recommendations. Please note:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>AI recommendations may not be perfect or suitable for all users</li>
                <li>AI systems can make mistakes or provide unexpected results</li>
                <li>Always exercise your own judgment when following recommendations</li>
                <li>KazeFit is not responsible for any decisions made based on AI recommendations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">10. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless KazeFit, its officers, directors, and employees from any claims, damages, or costs arising from your violation of these terms or misuse of the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">11. Severability</h2>
              <p>
                If any provision of this Legal Notice is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">12. Contacto for Legal Matters</h2>
              <p className="mb-4">
                For any legal inquiries or concerns, please contact:
              </p>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p><strong>KazeFit Legal Department</strong></p>
                <p className="text-sm text-muted-foreground mt-2">Email: legal@kaze.app</p>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
