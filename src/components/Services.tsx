import React, { useState } from 'react'
import {
  Home, Car, Shield, Monitor,
  MapPin, CheckCircle2, ArrowRight,
  Building2, Camera, Printer, Globe
} from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/**
 * Données des services Abou Maliki Multi-Service
 */
const servicesData = [
  {
    id: 'immobilier',
    icon: Home,
    emoji: '🏠',
    color: 'from-brand-500 to-brand-700',
    bgLight: 'bg-brand-50',
    borderColor: 'border-brand-200',
    accentColor: 'text-brand-600',
    title: 'Immobilier',
    subtitle: 'Vente & Location',
    description:
      'Nous vous accompagnons dans tous vos projets immobiliers : vente et acquisition de maisons et parcelles, location de résidences équipées ou non équipées.',
    features: [
      'Vente de maisons & parcelles',
      'Location de résidences équipées',
      'Location non équipées',
      'Conseil immobilier personnalisé',
      'Estimation gratuite',
    ],
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=80',
    tag: 'Populaire',
  },
  {
    id: 'voitures',
    icon: Car,
    emoji: '🚗',
    color: 'from-blue-500 to-blue-700',
    bgLight: 'bg-blue-50',
    borderColor: 'border-blue-200',
    accentColor: 'text-blue-600',
    title: 'Location de Voitures',
    subtitle: 'Tous types de véhicules',
    description:
      'Flotte variée de véhicules modernes et bien entretenus disponibles pour vos déplacements personnels, professionnels ou touristiques au Niger.',
    features: [
      'SUV & 4x4 tous terrains',
      'Berlines & citadines',
      'Véhicules avec ou sans chauffeur',
      'Location courte & longue durée',
      'Prix compétitifs',
    ],
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=600&auto=format&fit=crop&q=80',
    tag: 'Disponible 24/7',
  },
  {
    id: 'securite',
    icon: Shield,
    emoji: '🛡️',
    color: 'from-red-600 to-red-800',
    bgLight: 'bg-red-50',
    borderColor: 'border-red-200',
    accentColor: 'text-red-600',
    title: 'Sécurité Événementielle',
    subtitle: 'Protection professionnelle',
    description:
      'Équipe d\'agents expérimentés et vigilants pour assurer la sécurité de vos événements. Interventions rapides et coordination professionnelle.',
    features: [
      'Sécurité pour mariages',
      'Concerts & festivals',
      'Événements corporatifs',
      'Interventions rapides',
      'Équipe expérimentée',
    ],
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80',
    tag: 'Professionnel',
  },
  {
    id: 'digital',
    icon: Monitor,
    emoji: '💻',
    color: 'from-purple-500 to-purple-700',
    bgLight: 'bg-purple-50',
    borderColor: 'border-purple-200',
    accentColor: 'text-purple-600',
    title: 'Services Digitaux',
    subtitle: 'Communication & Impression',
    description:
      'Solutions complètes en communication digitale, conception graphique, impression professionnelle, création de sites web et marketing digital.',
    features: [
      'Conception de sites vitrine',
      'Marketing digital & réseaux sociaux',
      'Affiches & panneaux publicitaires',
      'Impression couleur & N&B',
      'Sublimation T-shirt & DTF',
      'Photo d\'identité & shooting',
      'Carte PVC professionnelle',
    ],
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&auto=format&fit=crop&q=80',
    tag: 'Complet',
  },
]

/**
 * Composant ServiceCard - Carte de service avec effet hover premium
 */
function ServiceCard({ service, index }: { service: typeof servicesData[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <div
      ref={ref}
      className={`group service-card overflow-hidden transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image header */}
      <div className="relative h-52 -mx-8 -mt-8 mb-6 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/90" />

        {/* Tag badge */}
        <div className="absolute top-4 right-4">
          <span className={`bg-white/90 backdrop-blur-sm ${service.accentColor} text-xs font-bold px-3 py-1.5 rounded-full shadow-sm`}>
            {service.tag}
          </span>
        </div>

        {/* Icon circle flottant */}
        <div className="absolute bottom-0 left-6 translate-y-1/2">
          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center
                        text-white shadow-lg transition-transform duration-500 ${isHovered ? 'scale-110 rotate-3' : ''}`}
          >
            <service.icon size={28} strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="pt-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-black text-brand-800 font-display">{service.title}</h3>
            <p className={`text-sm font-semibold ${service.accentColor}`}>{service.subtitle}</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-5">{service.description}</p>

        {/* Features list */}
        <ul className="space-y-2 mb-6">
          {service.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-700">
              <CheckCircle2 size={15} className={`${service.accentColor} flex-shrink-0`} />
              <span>{feature}</span>
            </li>
          ))}
          {service.features.length > 4 && (
            <li className={`text-sm font-semibold ${service.accentColor} pl-6`}>
              +{service.features.length - 4} autres services…
            </li>
          )}
        </ul>

        {/* CTA */}
        <a
          href="https://wa.me/22790779878"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-sm font-bold ${service.accentColor}
                      hover:gap-3 transition-all duration-300 group/btn`}
        >
          En savoir plus
          <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </div>
  )
}

/**
 * Section Services complète
 */
export default function Services() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()

  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Décoration de fond */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-300/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---- Titre de section ---- */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-badge">
            <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
            Nos Domaines d'Expertise
          </span>
          <h2 className="section-title">Nos Services</h2>
          <div className="gold-separator" />
          <p className="section-subtitle">
            Des solutions complètes et professionnelles pour répondre à tous vos besoins
            au Niger et à Niamey.
          </p>
        </div>

        {/* ---- Grille de services ---- */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* ---- Bande CTA en bas ---- */}
        <div
          className={`mt-16 bg-gradient-to-r from-brand-700 to-brand-800 rounded-3xl p-8 md:p-12
                      flex flex-col md:flex-row items-center justify-between gap-6 shadow-brand-lg`}
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-white font-display mb-2">
              Besoin d'un service personnalisé ?
            </h3>
            <p className="text-white/70">
              Contactez-nous directement, notre équipe vous répond rapidement.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="https://wa.me/22790779878"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp whitespace-nowrap"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
            <a
              href="tel:+22790779878"
              className="btn-outline whitespace-nowrap"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Appeler
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}