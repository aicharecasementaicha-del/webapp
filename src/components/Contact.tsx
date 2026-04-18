import React, { useState } from 'react'
import {
  Phone, MapPin, Clock, Send, CheckCircle2,
  MessageSquare, Mail
} from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

/**
 * Composant Contact - Section contact avec formulaire et informations
 */
export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation()

  const services = [
    'Immobilier - Vente/Achat',
    'Immobilier - Location',
    'Location de voitures',
    'Sécurité événementielle',
    'Création de site web',
    'Marketing digital',
    'Impression & Photocopie',
    'Sublimation T-shirt & DTF',
    'Photo d\'identité / Shooting',
    'Autre demande',
  ]

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulation d'envoi (pas de backend requis)
    await new Promise(res => setTimeout(res, 1500))
    setIsLoading(false)
    setSubmitted(true)

    // Ouvrir WhatsApp avec le message pré-rempli
    const msg = encodeURIComponent(
      `Bonjour Abou Maliki Multi-Service !\n\nNom: ${form.name}\nTéléphone: ${form.phone}\nService souhaité: ${form.service}\nMessage: ${form.message}`
    )
    window.open(`https://wa.me/22790779878?text=${msg}`, '_blank')
  }

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Décoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-gold-300/5 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-brand-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* ---- Titre ---- */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="section-badge">
            <MessageSquare size={14} />
            Prenons Contact
          </span>
          <h2 className="section-title">Contactez-Nous</h2>
          <div className="gold-separator" />
          <p className="section-subtitle">
            Notre équipe est disponible pour répondre à toutes vos demandes rapidement.
          </p>
        </div>

        {/* ---- Contenu ---- */}
        <div
          ref={contentRef}
          className={`grid lg:grid-cols-5 gap-12 transition-all duration-700 delay-200 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* ---- Infos contact (2 colonnes) ---- */}
          <div className="lg:col-span-2 space-y-6">

            {/* Carte WhatsApp */}
            <a
              href="https://wa.me/22790779878"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 bg-gradient-to-br from-[#25D366]/10 to-[#128C7E]/10
                         rounded-2xl border border-[#25D366]/30 hover:border-[#25D366]/60
                         hover:shadow-[0_8px_30px_rgba(37,211,102,0.2)] transition-all duration-400"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center
                               group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[#128C7E] font-bold text-sm uppercase tracking-wide mb-0.5">
                    WhatsApp (Recommandé)
                  </div>
                  <div className="text-gray-800 font-black text-xl">+227 90 77 98 78</div>
                  <div className="text-gray-500 text-xs mt-0.5">Réponse rapide garantie</div>
                </div>
              </div>
            </a>

            {/* Téléphones */}
            {[
              { num: '+227 90 77 98 78', label: 'Ligne principale', icon: Phone },
              { num: '+227 94 58 97 79', label: 'Ligne secondaire', icon: Phone },
            ].map((tel) => (
              <a
                key={tel.num}
                href={`tel:${tel.num.replace(/\s/g, '')}`}
                className="group flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100
                           hover:border-brand-200 hover:bg-brand-50 hover:shadow-brand transition-all duration-300"
              >
                <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center
                               group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <tel.icon size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-medium mb-0.5">{tel.label}</div>
                  <div className="text-gray-800 font-bold text-base group-hover:text-brand-700 transition-colors">
                    {tel.num}
                  </div>
                </div>
              </a>
            ))}

            {/* Localisation */}
            <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-white" />
              </div>
              <div>
                <div className="text-gray-500 text-xs font-medium mb-0.5">Localisation</div>
                <div className="text-gray-800 font-bold">Niamey, Niger</div>
                <div className="text-gray-500 text-xs mt-0.5">Disponible dans toute la ville</div>
              </div>
            </div>

            {/* Horaires */}
            <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-brand-600" />
              </div>
              <div>
                <div className="text-gray-500 text-xs font-medium mb-0.5">Disponibilité</div>
                <div className="text-gray-800 font-bold">7 jours sur 7</div>
                <div className="text-gray-500 text-xs mt-0.5">08h00 – 21h00</div>
              </div>
            </div>

            {/* Carte Google Maps embed */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123984.87847295453!2d2.0300000!3d13.5114000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe9ffd9bb47a9e53%3A0x6c70b4cf374fe1f0!2sNiamey%2C%20Niger!5e0!3m2!1sfr!2sfr!4v1600000000000!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte de localisation Abou Maliki - Niamey"
              />
            </div>
          </div>

          {/* ---- Formulaire de contact (3 colonnes) ---- */}
          <div className="lg:col-span-3">
            {submitted ? (
              /* Confirmation */
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-brand-50 rounded-3xl border border-brand-100">
                <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} className="text-brand-600" />
                </div>
                <h3 className="text-2xl font-black text-brand-800 font-display mb-3">
                  Message Envoyé !
                </h3>
                <p className="text-gray-600 mb-6 max-w-sm">
                  Votre demande a été transmise. Une fenêtre WhatsApp s'est ouverte pour faciliter la communication.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/22790779878"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Continuer sur WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline border-brand-600 text-brand-700 hover:bg-brand-700 hover:text-white hover:border-brand-700"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              /* Formulaire */
              <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-3xl border border-gray-100 shadow-lg">
                <div>
                  <h3 className="text-2xl font-black text-brand-800 font-display mb-1">
                    Envoyez-nous un message
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Remplissez le formulaire, nous vous répondrons via WhatsApp.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Nom */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className="form-input"
                    />
                  </div>

                  {/* Téléphone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+227 XX XX XX XX"
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service souhaité *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Sélectionner un service…</option>
                    {services.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Votre message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre demande en détails…"
                    className="form-input resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Envoyer via WhatsApp
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-400">
                  En soumettant, vous serez redirigé vers WhatsApp avec votre message pré-rempli.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}