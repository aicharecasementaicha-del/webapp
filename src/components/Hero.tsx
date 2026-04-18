import React, { useEffect, useState } from 'react'
import { ArrowRight, Star, ChevronDown } from 'lucide-react'

/**
 * Composant Hero Section - Section principale avec animation et CTA
 * Design premium avec fond dégradé vert foncé et accents dorés
 */
export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToServices = () => {
    const el = document.querySelector('#services')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ---- Background ---- */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Blobs décoratifs animés */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-400/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-700/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Image overlay en background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&auto=format&fit=crop&q=60')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/80 via-brand-800/60 to-brand-900/90" />

      {/* ---- Contenu ---- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">

        {/* Badge supérieur */}
        <div
          className={`transition-all duration-700 delay-100 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-flex items-center gap-2 bg-gold-500/20 text-gold-300 border border-gold-500/30 px-5 py-2 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm">
            <Star size={14} fill="currentColor" />
            Votre Partenaire de Confiance à Niamey
            <Star size={14} fill="currentColor" />
          </span>
        </div>

        {/* Titre principal */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="font-display font-black text-white mb-4">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-tight">
              ABOU MALIKI
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 text-gradient-gold font-bold">
              MULTI-SERVICE
            </span>
          </h1>
        </div>

        {/* Séparateur doré */}
        <div
          className={`transition-all duration-700 delay-300 ${
            isLoaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        >
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto my-6" />
        </div>

        {/* Sous-titre */}
        <div
          className={`transition-all duration-700 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white/80 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-4">
            Immobilier · Location de Voitures · Sécurité Événementielle · Services Digitaux
          </p>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Professionnalisme, rapidité et fiabilité pour tous vos besoins.
            Leader du multi-service au Niger.
          </p>
        </div>

        {/* Boutons CTA */}
        <div
          className={`transition-all duration-700 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a
              href="https://wa.me/22790779878"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base font-bold py-4 px-8 rounded-xl shadow-lg"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contacter sur WhatsApp
            </a>
            <button
              onClick={scrollToServices}
              className="btn-outline text-base font-bold py-4 px-8 rounded-xl"
            >
              Nos Services
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div
          className={`transition-all duration-700 delay-700 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {[
              { number: '500+', label: 'Clients Satisfaits' },
              { number: '4', label: 'Domaines d\'Expertise' },
              { number: '10+', label: 'Années d\'Expérience' },
              { number: '100%', label: 'Professionnalisme' },
            ].map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="text-2xl sm:text-3xl font-black text-gold-400 font-display mb-1">
                  {stat.number}
                </div>
                <div className="text-white/70 text-xs sm:text-sm font-medium leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---- Scroll indicator ---- */}
      <button
        onClick={scrollToServices}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-gold-400
                    transition-all duration-500 animate-bounce-slow ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ChevronDown size={32} />
      </button>

      {/* ---- Wave décoratif bas ---- */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 sm:h-16 lg:h-20">
          <path
            fill="#ffffff"
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </div>
    </section>
  )
}