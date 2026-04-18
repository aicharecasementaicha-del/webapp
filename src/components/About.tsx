import React from 'react'
import { CheckCircle2, Award, Users, Zap, Heart, Globe, TrendingUp } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const values = [
  {
    icon: Award,
    title: 'Professionnalisme',
    desc: 'Chaque mission est traitée avec rigueur, expertise et engagement total envers l\'excellence.',
    color: 'text-gold-500',
    bg: 'bg-gold-500/10',
  },
  {
    icon: Zap,
    title: 'Rapidité',
    desc: 'Des interventions et réponses rapides pour satisfaire vos besoins dans les meilleurs délais.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Heart,
    title: 'Fiabilité',
    desc: 'Une relation de confiance durable basée sur la transparence, l\'honnêteté et la qualité.',
    color: 'text-red-500',
    bg: 'bg-red-500/10',
  },
  {
    icon: Users,
    title: 'Proximité',
    desc: 'Une équipe locale qui comprend vos besoins et reste disponible pour vous accompagner.',
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
]

const achievements = [
  'Plus de 500 clients satisfaits',
  '4 domaines d\'expertise couverts',
  'Équipe formée et expérimentée',
  'Service disponible 7j/7',
  'Basé à Niamey, Niger',
  'Prix compétitifs & transparents',
]

/**
 * Section À propos - Présentation de la société
 */
export default function About() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation()
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation()
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation()

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ---- Titre de section ---- */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-badge">
            <Globe size={14} />
            Notre Histoire
          </span>
          <h2 className="section-title">À Propos de Nous</h2>
          <div className="gold-separator" />
          <p className="section-subtitle">
            Une entreprise nigérienne engagée, pluridisciplinaire et ancrée dans la réalité locale.
          </p>
        </div>

        {/* ---- Contenu principal ---- */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Colonne gauche - Texte */}
          <div
            ref={leftRef}
            className={`transition-all duration-700 delay-200 ${
              leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <span className="section-badge mb-6">
              <TrendingUp size={14} />
              Fondée à Niamey
            </span>

            <h3 className="text-3xl md:text-4xl font-black text-brand-800 font-display mb-6 leading-tight">
              Votre Partenaire Multi-Service
              <span className="block text-gradient-brand mt-1">de Confiance au Niger</span>
            </h3>

            <div className="gold-separator-left mb-6" />

            <p className="text-gray-600 leading-relaxed mb-5">
              <strong className="text-brand-700">Abou Maliki Multi-Service</strong> est une entreprise
              nigérienne fondée avec une vision claire : offrir des services de qualité supérieure
              dans plusieurs domaines clés de la vie quotidienne et professionnelle au Niger.
            </p>

            <p className="text-gray-600 leading-relaxed mb-5">
              Notre force réside dans notre <strong className="text-brand-700">polyvalence</strong> :
              qu'il s'agisse d'immobilier, de transport, de sécurité pour vos événements ou de
              communication digitale, nous disposons des compétences et des ressources pour
              vous accompagner efficacement.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Basés à <strong className="text-brand-700">Niamey, la capitale du Niger</strong>,
              nous servons une clientèle variée — particuliers, entreprises, institutions — avec
              le même souci de qualité et de satisfaction.
            </p>

            {/* Liste de réalisations */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-brand-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex gap-4">
              <a
                href="https://wa.me/22790779878"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Nous Contacter
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a href="#contact" className="btn-outline border-brand-600 text-brand-700 hover:bg-brand-700 hover:text-white hover:border-brand-700">
                Localisation
              </a>
            </div>
          </div>

          {/* Colonne droite - Visuels */}
          <div
            ref={rightRef}
            className={`transition-all duration-700 delay-400 ${
              rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Image principale */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=700&auto=format&fit=crop&q=80"
                  alt="Équipe Abou Maliki Multi-Service"
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />

                {/* Badge flottant sur l'image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center flex-shrink-0">
                        <Globe size={22} className="text-white" />
                      </div>
                      <div>
                        <div className="font-black text-brand-800 text-sm font-display">
                          ABOU MALIKI MULTI-SERVICE
                        </div>
                        <div className="text-gray-500 text-xs">Niamey, Niger • Fondée localement</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image secondaire flottante */}
              <div className="absolute -bottom-8 -right-4 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&auto=format&fit=crop&q=80"
                  alt="Équipe en action"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Stat flottante */}
              <div className="absolute -top-6 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-brand-100 hidden md:block animate-float">
                <div className="text-3xl font-black text-brand-700 font-display">500+</div>
                <div className="text-xs text-gray-500 font-medium">Clients satisfaits</div>
              </div>
            </div>
          </div>
        </div>

        {/* ---- Valeurs de l'entreprise ---- */}
        <div ref={valuesRef}>
          <div
            className={`text-center mb-10 transition-all duration-700 ${
              valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-2xl md:text-3xl font-black text-brand-800 font-display">
              Nos Valeurs Fondamentales
            </h3>
            <div className="gold-separator" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`group p-6 rounded-2xl border-2 border-gray-100 hover:border-brand-200
                           hover:shadow-brand transition-all duration-500 hover:-translate-y-1 cursor-default
                           transition-all duration-700 ${
                  valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className={`w-12 h-12 ${value.bg} rounded-xl flex items-center justify-center mb-4
                                 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon size={22} className={value.color} />
                </div>
                <h4 className="font-black text-brand-800 text-lg font-display mb-2">{value.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}