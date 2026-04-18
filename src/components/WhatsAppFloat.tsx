import React, { useState } from 'react'
import { X, MessageSquare } from 'lucide-react'
import { useScrollPosition } from '../hooks/useScrollAnimation'

/**
 * Composant WhatsApp flottant - Bouton persistant en bas à droite
 * Apparaît après un certain scroll avec animation pulse
 */
export default function WhatsAppFloat() {
  const scrollY = useScrollPosition()
  const [isExpanded, setIsExpanded] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const isVisible = scrollY > 300 && !dismissed

  return (
    <>
      {/* ---- Bouton flottant principal ---- */}
      <div
        className={`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'
        }`}
      >
        {/* Popup de message */}
        {isExpanded && (
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 w-72 mb-2 animate-fade-up">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
              <div className="relative">
                <div className="w-12 h-12 bg-brand-700 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-9 h-9">
                    <circle cx="50" cy="50" r="47" fill="#1e5a35" stroke="#c8a84b" strokeWidth="4" />
                    <circle cx="50" cy="50" r="30" fill="#103e2a" />
                    <ellipse cx="50" cy="50" rx="20" ry="25" fill="none" stroke="#4f8a5a" strokeWidth="2" />
                    <ellipse cx="50" cy="50" rx="10" ry="25" fill="none" stroke="#4f8a5a" strokeWidth="2" />
                    <line x1="30" y1="50" x2="70" y2="50" stroke="#4f8a5a" strokeWidth="2" />
                    <circle cx="50" cy="50" r="4" fill="#c8a84b" />
                  </svg>
                </div>
                {/* Point vert en ligne */}
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#25D366] rounded-full border-2 border-white" />
              </div>
              <div className="flex-1">
                <div className="font-black text-gray-800 text-sm font-display">Abou Maliki</div>
                <div className="text-[#25D366] text-xs font-medium">● En ligne</div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message */}
            <div className="bg-brand-50 rounded-xl rounded-tl-sm p-3 mb-4 border border-brand-100">
              <p className="text-gray-700 text-sm leading-relaxed">
                Bonjour 👋 Bienvenue chez <strong>Abou Maliki Multi-Service</strong> !
              </p>
              <p className="text-gray-600 text-sm mt-2">
                Comment pouvons-nous vous aider aujourd'hui ?
              </p>
              <div className="text-gray-400 text-xs mt-2">
                Immobilier · Location · Sécurité · Digital
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/22790779878?text=Bonjour%20Abou%20Maliki%20Multi-Service%2C%20je%20voudrais%20des%20informations%20sur%20vos%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full justify-center text-sm py-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Démarrer une conversation
            </a>

            <button
              onClick={() => { setDismissed(true); setIsExpanded(false) }}
              className="w-full text-center text-gray-400 hover:text-gray-600 text-xs mt-2 py-1 transition-colors"
            >
              Fermer
            </button>
          </div>
        )}

        {/* ---- Bouton principal WhatsApp ---- */}
        <div className="relative">
          {/* Anneau pulse */}
          {!isExpanded && (
            <>
              <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />
              <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping"
                   style={{ animationDelay: '0.5s' }} />
            </>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`relative w-16 h-16 rounded-full flex items-center justify-center
                        shadow-[0_4px_20px_rgba(37,211,102,0.5)] transition-all duration-300
                        ${isExpanded
                          ? 'bg-gray-600 hover:bg-gray-700 scale-90'
                          : 'bg-[#25D366] hover:bg-[#1DA851] hover:scale-110'
                        }`}
            aria-label="Contacter sur WhatsApp"
          >
            {isExpanded ? (
              <X size={26} className="text-white" />
            ) : (
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            )}
          </button>

          {/* Bulle de notification */}
          {!isExpanded && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">1</span>
            </div>
          )}
        </div>
      </div>
    </>
  )
}