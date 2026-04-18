import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

/**
 * Application principale - Abou Maliki Multi-Service
 * Site professionnel complet pour une entreprise nigérienne multi-service
 *
 * Sections :
 * 1. Navbar - Navigation sticky responsive
 * 2. Hero - Section principale avec CTA
 * 3. Services - 4 domaines (Immobilier, Voitures, Sécurité, Digital)
 * 4. About - Présentation et valeurs
 * 5. Gallery - Galerie avec filtres et lightbox
 * 6. Testimonials - Carrousel de témoignages
 * 7. Contact - Formulaire + infos de contact
 * 8. Footer - Pied de page complet
 * 9. WhatsAppFloat - Bouton WhatsApp flottant
 */
export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Page principale */}
      <main>
        {/* 1. Section Hero */}
        <Hero />

        {/* 2. Section Services */}
        <Services />

        {/* 3. Section À propos */}
        <About />

        {/* 4. Section Galerie */}
        <Gallery />

        {/* 5. Section Témoignages */}
        <Testimonials />

        {/* 6. Section Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Bouton WhatsApp flottant */}
      <WhatsAppFloat />
    </div>
  )
}