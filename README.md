# Abou Maliki Multi-Service - Site Web Professionnel

## Vue d'ensemble
- **Nom** : Abou Maliki Multi-Service
- **Objectif** : Site web professionnel pour une entreprise nigérienne multi-service
- **Localisation** : Niamey, Niger
- **Contact** : +227 90 77 98 78 / +227 94 58 97 79

## Fonctionnalités Complétées

### ✅ Pages & Sections
- **Navbar** — Navigation sticky responsive avec effet de transparence au scroll, menu mobile hamburger
- **Hero** — Section principale avec gradient animé, stats, CTA WhatsApp et bouton scroll
- **Services** — 4 cartes de services (Immobilier, Location Voitures, Sécurité Événementielle, Digital) avec images, hover effects, features lists
- **À Propos** — Présentation entreprise, valeurs (Professionnalisme, Rapidité, Fiabilité, Proximité), photos
- **Galerie** — Grille avec filtres par catégorie, lightbox, 9 images
- **Témoignages** — Carrousel automatique avec 5 avis clients, indicateurs
- **Contact** — Formulaire WhatsApp, infos de contact, carte Google Maps, horaires
- **Footer** — 4 colonnes : À propos, Liens rapides, Services, Contact
- **WhatsApp Flottant** — Bouton persistant avec popup de message et effet pulse

### ✅ Caractéristiques Techniques
- React 18 + TypeScript + Vite
- Tailwind CSS v3 avec configuration personnalisée (palette brand/gold)
- Animations scroll (IntersectionObserver)
- Design mobile-first (xs, sm, md, lg, xl)
- SEO optimisé (meta tags, Open Graph)
- Smooth scrolling entre sections
- Formulaire de contact → redirection WhatsApp avec message pré-rempli

## Palette de Couleurs
- **Vert foncé** : #1e5a35 (brand-600) - Couleur principale
- **Vert profond** : #103e2a (brand-700) - Fonds sombres
- **Or** : #c8a84b (gold-500) - Accents dorés
- **Blanc** : #ffffff - Texte et fonds clairs
- **WhatsApp** : #25D366 - Boutons WhatsApp

## Structure du Projet
```
webapp/
├── src/
│   ├── App.tsx                    # Composant racine
│   ├── main.tsx                   # Point d'entrée
│   ├── index.css                  # Styles globaux + Tailwind
│   ├── components/
│   │   ├── Navbar.tsx             # Navigation
│   │   ├── Hero.tsx               # Section héro
│   │   ├── Services.tsx           # Services (4 catégories)
│   │   ├── About.tsx              # À propos + valeurs
│   │   ├── Gallery.tsx            # Galerie + filtres + lightbox
│   │   ├── Testimonials.tsx       # Témoignages clients (carousel)
│   │   ├── Contact.tsx            # Contact + formulaire
│   │   ├── Footer.tsx             # Pied de page
│   │   └── WhatsAppFloat.tsx      # Bouton WhatsApp flottant
│   └── hooks/
│       └── useScrollAnimation.tsx # Hooks scroll animation
├── public/
│   └── favicon.svg
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── ecosystem.config.cjs           # Config PM2
└── package.json
```

## Démarrage Rapide

### Développement local
```bash
# Installer les dépendances
npm install --legacy-peer-deps

# Démarrer le serveur de développement
npm run dev
# → http://localhost:3000
```

### Build production
```bash
npm run build
# → Génère le dossier dist/
```

### Avec PM2 (Sandbox)
```bash
npm run build
pm2 start ecosystem.config.cjs
```

## Technologies
- **Framework** : React 18 + TypeScript
- **Bundler** : Vite 6
- **CSS** : Tailwind CSS 3
- **Icônes** : Lucide React
- **Polices** : Google Fonts (Montserrat + Inter)
- **Images** : Unsplash (libres de droits)

## Déploiement
- **Plateforme** : Cloudflare Pages
- **Statut** : ✅ Build validé
- **Dernière mise à jour** : Avril 2026

## Services Présentés
1. **Immobilier** — Vente & location de maisons, parcelles, résidences
2. **Location de Voitures** — SUV, berlines, avec/sans chauffeur
3. **Sécurité Événementielle** — Mariages, concerts, événements corporatifs
4. **Services Digitaux** — Sites web, marketing digital, impression, DTF, carte PVC, photo d'identité