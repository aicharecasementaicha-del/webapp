import React, { useState, useEffect } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/**
 * Données de témoignages clients
 */
const testimonials = [
  {
    id: 1,
    name: 'Ibrahim Mahamane',
    role: 'Entrepreneur',
    location: 'Niamey',
    text: 'Service immobilier exceptionnel ! Abou Maliki m\'a aidé à trouver ma maison de rêve à Niamey en très peu de temps. Équipe professionnelle et très disponible.',
    rating: 5,
    avatar: 'IM',
    bg: 'from-brand-600 to-brand-800',
  },
  {
    id: 2,
    name: 'Aminata Diallo',
    role: 'Directrice d\'événements',
    location: 'Niamey',
    text: 'Pour la sécurité de notre gala d\'entreprise, Abou Maliki a fourni une équipe impeccable. Intervention rapide, agents disciplinés. Je recommande vivement !',
    rating: 5,
    avatar: 'AD',
    bg: 'from-red-600 to-red-800',
  },
  {
    id: 3,
    name: 'Moussa Abdou',
    role: 'Commerçant',
    location: 'Niamey',
    text: 'J\'ai loué un SUV pour une semaine. Véhicule en parfait état, prix imbattable. Le service client était extrêmement professionnel et réactif.',
    rating: 5,
    avatar: 'MA',
    bg: 'from-blue-600 to-blue-800',
  },
  {
    id: 4,
    name: 'Fatoumata Issaka',
    role: 'Gérante boutique',
    location: 'Niamey',
    text: 'Site vitrine créé en moins d\'une semaine avec un design moderne. Marketing digital et impression de banderoles pour mon commerce. Résultats visibles immédiatement !',
    rating: 5,
    avatar: 'FI',
    bg: 'from-purple-600 to-purple-800',
  },
  {
    id: 5,
    name: 'Adamou Hassoumi',
    role: 'Particulier',
    location: 'Niamey',
    text: 'Location de résidence équipée parfaite pour mon séjour d\'affaires. Propre, confortable, bien situé à Niamey. Très bonne communication avec l\'équipe.',
    rating: 5,
    avatar: 'AH',
    bg: 'from-gold-500 to-gold-600',
  },
]

/**
 * Section Témoignages avec carousel
 */
export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const { ref, isVisible } = useScrollAnimation()

  // Autoplay
  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  const prev = () => {
    setIsAutoPlay(false)
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const next = () => {
    setIsAutoPlay(false)
    setCurrent(prev => (prev + 1) % testimonials.length)
  }

  return (
    <section className="py-24 bg-gradient-to-b from-brand-800 to-dark-900 relative overflow-hidden">
      {/* Décoration */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* ---- Titre ---- */}
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-flex items-center gap-2 bg-gold-500/20 text-gold-300 border border-gold-500/30
                           px-5 py-2 rounded-full text-sm font-semibold mb-6">
            <Star size={14} fill="currentColor" />
            Témoignages Clients
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white font-display">
            Ce Que Disent Nos Clients
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* ---- Carousel principal ---- */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Grande carte centrale */}
          <div className="relative max-w-3xl mx-auto mb-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10">
              {/* Icône quote */}
              <Quote className="text-gold-400/40 mb-4" size={48} />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array(testimonials[current].rating).fill(0).map((_, i) => (
                  <Star key={i} size={20} className="text-gold-400" fill="currentColor" />
                ))}
              </div>

              {/* Texte */}
              <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 italic min-h-[100px]">
                "{testimonials[current].text}"
              </p>

              {/* Auteur */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[current].bg}
                               flex items-center justify-center text-white font-black text-lg flex-shrink-0`}>
                  {testimonials[current].avatar}
                </div>
                <div>
                  <div className="font-black text-white text-base">{testimonials[current].name}</div>
                  <div className="text-white/60 text-sm">{testimonials[current].role}</div>
                  <div className="text-gold-400 text-xs font-medium mt-0.5">
                    📍 {testimonials[current].location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contrôles */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center
                         text-white transition-all duration-300 hover:scale-110 border border-white/20"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIsAutoPlay(false); setCurrent(i) }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-3 bg-gold-400'
                      : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center
                         text-white transition-all duration-300 hover:scale-110 border border-white/20"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* ---- Mini cards secondaires ---- */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-14">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => { setIsAutoPlay(false); setCurrent(i) }}
              className={`p-4 rounded-2xl border transition-all duration-300 text-left hover:scale-105 ${
                i === current
                  ? 'bg-white/15 border-gold-500/60 shadow-gold'
                  : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex gap-1 mb-2">
                {Array(t.rating).fill(0).map((_, j) => (
                  <Star key={j} size={10} className="text-gold-400" fill="currentColor" />
                ))}
              </div>
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center
                           text-white text-xs font-bold mb-2`}
              >
                {t.avatar}
              </div>
              <div className="text-white text-xs font-bold leading-tight">{t.name}</div>
              <div className="text-white/50 text-xs mt-0.5">{t.role}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}