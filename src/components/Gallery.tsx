import React, { useState } from 'react'
import { X, ZoomIn, Images } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/**
 * Données de la galerie - Images Unsplash libres de droits
 */
const galleryItems = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=70',
    category: 'immobilier',
    label: 'Villa moderne',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&auto=format&fit=crop&q=70',
    category: 'immobilier',
    label: 'Résidence équipée',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=600&auto=format&fit=crop&q=70',
    category: 'voiture',
    label: 'Location SUV',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=70',
    category: 'voiture',
    label: 'Flotte de véhicules',
    span: 'col-span-2 row-span-1',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=70',
    category: 'securite',
    label: 'Sécurité événement',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop&q=70',
    category: 'securite',
    label: 'Concert sécurisé',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&auto=format&fit=crop&q=70',
    category: 'digital',
    label: 'Communication digitale',
    span: 'col-span-1 row-span-1',
  },
    {
    id: 8,
    src: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=600&auto=format&fit=crop&q=70',
    category: 'digital',
    label: 'Impression professionnelle',
    span: 'col-span-1 row-span-1',
  }, 
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=70',
    category: 'immobilier',
    label: 'Intérieur luxueux',
    span: 'col-span-1 row-span-1',
  },
]

const filters = [
  { id: 'all', label: 'Tout voir' },
  { id: 'immobilier', label: '🏠 Immobilier' },
  { id: 'voiture', label: '🚗 Voitures' },
  { id: 'securite', label: '🛡️ Sécurité' },
  { id: 'digital', label: '💻 Digital' },
]

/**
 * Section Galerie avec filtres et lightbox
 */
export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxImage, setLightboxImage] = useState<typeof galleryItems[0] | null>(null)
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()

  const filtered = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter)

  return (
    <section id="gallery" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Décoration */}
      <div className="absolute top-0 left-0 w-1/2 h-1 bg-gradient-to-r from-brand-600 to-transparent" />
      <div className="absolute top-0 right-0 w-1/2 h-1 bg-gradient-to-l from-brand-600 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---- Titre ---- */}
        <div
          ref={titleRef}
          className={`text-center mb-12 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-badge">
            <Images size={14} />
            Nos Réalisations
          </span>
          <h2 className="section-title">Galerie</h2>
          <div className="gold-separator" />
          <p className="section-subtitle">
            Découvrez nos projets immobiliers, nos véhicules, nos événements sécurisés
            et nos créations digitales.
          </p>
        </div>

        {/* ---- Filtres ---- */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-10 transition-all duration-700 delay-200 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-brand-600 text-white shadow-brand'
                  : 'bg-white text-gray-600 hover:bg-brand-50 hover:text-brand-700 border border-gray-200 hover:border-brand-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* ---- Grille Masonry ---- */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className={`group gallery-item cursor-pointer
                          transition-all duration-500 ${
                index === 0 || index === 3 ? 'md:col-span-2' : ''
              }`}
              style={{
                animationDelay: `${index * 80}ms`,
              }}
            >
              <img
                src={item.thumb}
                alt={item.label}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="gallery-overlay">
                <div className="flex items-end justify-between w-full">
                  <div>
                    <p className="text-white font-bold text-sm">{item.label}</p>
                    <span className="text-white/70 text-xs capitalize">{item.category}</span>
                  </div>
                  <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <ZoomIn size={16} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ---- CTA Galerie ---- */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/22790779878"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Demander un service similaire
          </a>
        </div>
      </div>

      {/* ---- Lightbox ---- */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full
                       flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm"
            onClick={() => setLightboxImage(null)}
          >
            <X size={24} />
          </button>

          <div
            className="max-w-4xl w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.label}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-bold text-lg">{lightboxImage.label}</p>
              <p className="text-white/50 text-sm capitalize mt-1">{lightboxImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}