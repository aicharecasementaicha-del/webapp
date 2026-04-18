import React from 'react'
import { Phone, MapPin, ArrowUp, Globe } from 'lucide-react'

const quickLinks = [
  { label: 'Accueil', href: '#home' },
  { label: 'Nos Services', href: '#services' },
  { label: 'À Propos', href: '#about' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  'Vente & Location Immobilier',
  'Location de Voitures',
  'Sécurité Événementielle',
  'Création Site Vitrine',
  'Marketing Digital',
  'Impression & DTF',
  'Photo d\'identité',
  'Carte PVC',
]

/**
 * Composant Footer - Pied de page professionnel
 */
export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-b from-brand-800 to-dark-900 text-white relative overflow-hidden">
      {/* Décoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* ---- Contenu principal ---- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ---- Colonne 1 : À propos ---- */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="47" fill="#1e5a35" stroke="#c8a84b" strokeWidth="3" />
                  <circle cx="50" cy="50" r="30" fill="#103e2a" />
                  <ellipse cx="50" cy="50" rx="20" ry="25" fill="none" stroke="#4f8a5a" strokeWidth="1.5" />
                  <ellipse cx="50" cy="50" rx="10" ry="25" fill="none" stroke="#4f8a5a" strokeWidth="1.5" />
                  <line x1="30" y1="50" x2="70" y2="50" stroke="#4f8a5a" strokeWidth="1.5" />
                  <line x1="32" y1="38" x2="68" y2="38" stroke="#4f8a5a" strokeWidth="1" />
                  <line x1="32" y1="62" x2="68" y2="62" stroke="#4f8a5a" strokeWidth="1" />
                  <circle cx="50" cy="50" r="4" fill="#c8a84b" />
                </svg>
              </div>
              <div>
                <div className="font-black text-white text-base font-display">ABOU MALIKI</div>
                <div className="text-gold-400 text-xs font-semibold tracking-widest uppercase">Multi-Service</div>
              </div>
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Votre partenaire multi-service de confiance à Niamey, Niger. Professionnalisme,
              rapidité et fiabilité pour tous vos projets.
            </p>

            {/* Réseaux sociaux */}
            <div className="flex gap-3">
              <a
                href="https://wa.me/22790779878"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#25D366]/20 hover:bg-[#25D366] rounded-xl flex items-center justify-center
                           transition-all duration-300 hover:scale-110 border border-[#25D366]/30"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href="tel:+22790779878"
                className="w-10 h-10 bg-brand-600/30 hover:bg-brand-500 rounded-xl flex items-center justify-center
                           transition-all duration-300 hover:scale-110 border border-brand-500/30"
                aria-label="Téléphone"
              >
                <Phone size={18} />
              </a>
              <a
                href="#home"
                className="w-10 h-10 bg-gold-500/20 hover:bg-gold-500 rounded-xl flex items-center justify-center
                           transition-all duration-300 hover:scale-110 border border-gold-500/30"
                aria-label="Site web"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* ---- Colonne 2 : Liens rapides ---- */}
          <div>
            <h4 className="font-black text-white text-base font-display mb-5 relative inline-block">
              Liens Rapides
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold-500 rounded-full" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/60 hover:text-gold-400 text-sm transition-all duration-300
                               hover:translate-x-1 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500/60 group-hover:bg-gold-400 rounded-full flex-shrink-0 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Colonne 3 : Services ---- */}
          <div>
            <h4 className="font-black text-white text-base font-display mb-5 relative inline-block">
              Nos Services
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold-500 rounded-full" />
            </h4>
            <ul className="space-y-3">
              {services.map(service => (
                <li key={service}>
                  <button
                    onClick={() => handleNavClick('#services')}
                    className="text-white/60 hover:text-gold-400 text-sm transition-all duration-300
                               hover:translate-x-1 flex items-center gap-2 group text-left"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500/60 group-hover:bg-gold-400 rounded-full flex-shrink-0 transition-colors mt-0.5" />
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- Colonne 4 : Contact ---- */}
          <div>
            <h4 className="font-black text-white text-base font-display mb-5 relative inline-block">
              Nous Contacter
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold-500 rounded-full" />
            </h4>
            <div className="space-y-4">
              {['+227 90 77 98 78', '+227 94 58 97 79'].map(num => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 bg-brand-700/50 rounded-lg flex items-center justify-center
                                 group-hover:bg-brand-600 transition-colors flex-shrink-0">
                    <Phone size={16} className="text-white" />
                  </div>
                  <span className="text-white/60 group-hover:text-gold-400 text-sm transition-colors">
                    {num}
                  </span>
                </a>
              ))}

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-700/50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-white" />
                </div>
                <span className="text-white/60 text-sm">Niamey, Niger</span>
              </div>

              {/* CTA WhatsApp */}
              <a
                href="https://wa.me/22790779878"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366]/20 hover:bg-[#25D366]/30
                           rounded-xl p-3 border border-[#25D366]/30 transition-all duration-300 mt-4"
              >
                <svg className="w-5 h-5 text-[#25D366] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <div>
                  <div className="text-white text-xs font-bold">WhatsApp</div>
                  <div className="text-white/50 text-xs">Message instantané</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Barre bas ---- */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Abou Maliki Multi-Service. Tous droits réservés.
            Niamey, Niger.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-white/30 text-xs">Fait avec ❤️ au Niger</span>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 bg-brand-600 hover:bg-gold-500 rounded-lg flex items-center justify-center
                         transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-brand"
              aria-label="Retour en haut"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}