<div align="center">

# 🌿 Les Nuances du Plaisir

**Site vitrine & prise de rendez-vous d'un cabinet de sexothérapie**
_Un accompagnement bienveillant, sans tabous ni jugements._

[![Site en ligne](https://img.shields.io/badge/🌐_Voir_le_site-lesnuancesduplaisir.vercel.app-C97B63?style=for-the-badge)](https://lesnuancesduplaisir.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=flat-square&logo=shadcnui&logoColor=white)
![Cal.com](https://img.shields.io/badge/Cal.com-111827?style=flat-square&logo=caldotcom&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-729B1B?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![Vercel](https://img.shields.io/badge/Déployé_sur-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)

</div>

---

## 📖 À propos du projet

**Les Nuances du Plaisir** est le site web d'un sexothérapeute / guérisseur qui propose un accompagnement alliant **spiritualité et sexualité**, en séances individuelles, en couple ou en groupe, en présentiel ou en distanciel.

Le site a été pensé comme un espace **rassurant, sensoriel et élégant** : une direction artistique chaleureuse, des animations douces, et un parcours simple pour contacter le praticien ou réserver une séance.

👉 **Démo en ligne : [lesnuancesduplaisir.vercel.app](https://lesnuancesduplaisir.vercel.app/)**

---

## ✨ Fonctionnalités

- 🎨 **Direction artistique soignée** : palette chaude (crème, terracotta, aubergine, doré, vert sauge), titres en serif, design responsive
- 🎞️ **Animations fluides 100% CSS** : optimisées pour la performance (zéro JavaScript bloquant)
- 🏠 **Page d'accueil** : héro, présentation, aperçu des accompagnements
- 👤 **Page À propos**
- 🧘 **Page Accompagnements** : détail des séances, tarifs et durées, FAQ structurée
- 📅 **Prise de rendez-vous** via **Cal.com** (widget intégré, chargé en lazy-loading)
- ✉️ **Contact direct sécurisé** : lien `mailto:` pré-rempli, zéro collecte de données sur le site
- ⚖️ **Pages légales** : mentions légales et politique de confidentialité (configurées en `noindex`)
- 🔒 **Sécurité renforcée** : CSP, HSTS, en-têtes de sécurité stricts
- 🔎 **SEO Enterprise** : JSON-LD avancé, Open Graph dynamiques, canonicals, fil d'Ariane, sitemap et robots.txt optimisés
- 📈 **Analytics** respectueux via Vercel Analytics
- 🧪 **Tests robustes** : couverture unitaire, intégration et End-to-End (E2E)

---

## 🛠️ Stack technique

| Catégorie                   | Technologies                                                                                                                  |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Framework**               | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) · [React 19](https://react.dev/)                                    |
| **Langage**                 | [TypeScript](https://www.typescriptlang.org/)                                                                                 |
| **Style**                   | [Tailwind CSS 4](https://tailwindcss.com/) · [shadcn/ui](https://ui.shadcn.com/) · Base UI                                    |
| **Animations**              | CSS natif (Intersection Observer)                                                                                             |
| **Réservation**             | [Cal.com](https://cal.com/) (`@calcom/embed-react`)                                                                           |
| **SEO**                     | Next.js Metadata API · `next/og` (Images dynamiques) · JSON-LD                                                                |
| **UI / UX**                 | [Lucide](https://lucide.dev/) (icônes) · [Sonner](https://sonner.emilkowal.ski/) (toasts)                                     |
| **Analytics**               | [Vercel Analytics](https://vercel.com/analytics)                                                                              |
| **Tests**                   | [Vitest](https://vitest.dev/) · [React Testing Library](https://testing-library.com/) · [Playwright](https://playwright.dev/) |
| **Qualité**                 | ESLint 9 · `eslint-config-next`                                                                                               |
| **Gestionnaire de paquets** | [pnpm](https://pnpm.io/)                                                                                                      |
| **Hébergement**             | [Vercel](https://vercel.com/)                                                                                                 |

---

## 🗂️ Structure du projet

```text
les-nuances-du-plaisir/
├── public/                  # Assets statiques (logo, images)
├── src/
│   ├── app/                 # Routes (App Router), layouts, sitemap, robots, OG images
│   ├── components/          # Composants React (UI, layout, SEO)
│   ├── data/                # Données statiques (séances, tarifs, contenus…)
│   └── lib/
│       ├── seo/             # Configuration, métadonnées et schémas JSON-LD centralisés
│       └── utils/           # Utilitaires
├── tests/                   # Suite de tests automatisés
│   ├── unit/                # Tests unitaires (Vitest)
│   ├── integration/         # Tests d'intégration des composants (Vitest)
│   └── e2e/                 # Tests de bout en bout (Playwright)
├── components.json          # Configuration shadcn/ui
├── next.config.ts           # Config Next.js + en-têtes de sécurité (CSP, HSTS…)
├── playwright.config.ts     # Configuration de Playwright
├── vitest.config.mts        # Configuration de Vitest
├── postcss.config.mjs       # Config PostCSS / Tailwind
├── tsconfig.json            # Config TypeScript
└── package.json
```

---

## 🚀 Démarrage rapide

### Prérequis

- [Node.js](https://nodejs.org/) **20.9+**
- [pnpm](https://pnpm.io/installation)

### Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/MacFly-99/LesNuancesduPlaisir.git
cd LesNuancesduPlaisir

# 2. Installer les dépendances
pnpm install

# 3. Configurer les variables d'environnement
cp .env.example .env.local   # ou crée le fichier à la main (voir ci-dessous)

# 4. Lancer le serveur de développement
pnpm dev
```

Le site est alors disponible sur [http://localhost:3000](http://localhost:3000).

### 🔐 Variables d'environnement

Crée un fichier `.env.local` à la racine du projet :

```env
# URL de base du site (utilisée pour le SEO, les OG images et le sitemap)
# En local : http://localhost:3000
# En prod : https://lesnuancesduplaisir.vercel.app
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 📜 Scripts disponibles

| Commande          | Description                                       |
| ----------------- | ------------------------------------------------- |
| `pnpm dev`        | Lance le serveur de développement (Turbopack)     |
| `pnpm build`      | Compile l'application pour la production          |
| `pnpm start`      | Lance le serveur de production (après build)      |
| `pnpm lint`       | Analyse le code avec ESLint                       |
| `pnpm test`       | Lance tous les tests (Vitest)                     |
| `pnpm test:watch` | Lance Vitest en mode interactif (watch mode)      |
| `pnpm test:e2e`   | Lance les tests End-to-End avec Playwright        |

---

## 🧪 Tests

Le projet est couvert par une suite de tests automatisés pour garantir la fiabilité de l'interface et des parcours utilisateurs.

### 1. Tests unitaires & d'intégration (Vitest)

Utilisant **Vitest** et **React Testing Library**, ils vérifient le bon fonctionnement des composants isolés (ex : affichage du footer, données des services) et des interactions complexes (ex : changement d'onglet de réservation, génération des liens `mailto`).

```bash
# Lancer les tests en mode "run" (une seule fois)
pnpm test

# Lancer les tests en mode "watch" (pour le développement)
pnpm test:watch
```

### 2. Tests End-to-End (Playwright)

Utilisant **Playwright**, ils simulent le comportement d'un utilisateur réel dans un navigateur (Chromium). Ils valident les parcours critiques : navigation globale (desktop/mobile), ouverture du menu burger, et chargement effectif du widget de réservation Cal.com.

```bash
# Lancer les tests E2E (le serveur Next.js se lancera automatiquement si besoin)
pnpm test:e2e
```

---

## 🛡️ Sécurité

La sécurité a été configurée de manière stricte pour protéger les visiteurs et le site :

- **Content Security Policy (CSP)** stricte, adaptée à la production (autorise Cal.com)
- **HSTS** (HTTP Strict Transport Security)
- En-têtes de sécurité supplémentaires configurés dans `next.config.ts` (`X-Frame-Options`, `X-Content-Type-Options`, etc.)
- **Zéro stockage de données** : le formulaire de contact ayant été remplacé par un lien `mailto:`, aucune donnée personnelle ne transite par le serveur ou la base de données.

---

## 🔎 SEO Enterprise

Le référencement a été traité avec les standards d'une entreprise :

- **Métadonnées dynamiques** : title, description et canonicals uniques par page via la Metadata API
- **Open Graph & Twitter Cards** générées dynamiquement via `next/og` (images 1200x630)
- **Données structurées JSON-LD avancées** (via un graph unifié) : `Organization`, `WebSite`, `LocalBusiness`, `Person`, `Service`, `FAQPage`, `BreadcrumbList`
- **Fil d'Ariane** (Breadcrumbs) visuel et structuré sur toutes les pages
- **`sitemap.xml` et `robots.txt`** générés dynamiquement et optimisés
- **Architecture `lib/seo/`** : configuration centralisée (source unique de vérité)
- Site référencé sur **Google Search Console**

---

## 🎨 Design system

Les couleurs et les rayons sont définis comme tokens Tailwind dans `src/app/globals.css`.

| Rôle                   | Token        | Valeur             |
| ---------------------- | ------------ | ------------------ |
| Fond                   | `background` | `hsl(30 33% 96%)`  |
| Texte                  | `foreground` | `hsl(345 15% 15%)` |
| Primaire (terracotta)  | `primary`    | `hsl(14 49% 59%)`  |
| Secondaire (aubergine) | `secondary`  | `hsl(330 26% 23%)` |
| Accent (doré)          | `accent`     | `hsl(43 48% 58%)`  |
| Vert sauge             | `sage`       | `hsl(135 20% 55%)` |
| Neutre doux            | `muted`      | `hsl(30 20% 90%)`  |

Les titres (`h1`–`h6`) utilisent une police serif avec un léger resserrement des lettres pour un rendu élégant.

---

## ☁️ Déploiement

Le projet est déployé sur **Vercel** avec déploiement continu depuis la branche principale.

1. Importer le dépôt sur Vercel
2. Ajouter la variable d'environnement `NEXT_PUBLIC_SITE_URL`
3. Déployer 🚀

---

## 🗺️ Historique du développement

Le projet a été organisé en issues GitHub, toutes terminées :

Dépendances → Direction artistique → Layout → Animations → Réservation → Page À propos → Page Accompagnements → Pages légales → Sécurité → SEO → Refactoring Contact (mailto) → SEO Enterprise → Optimisation des performances (CSS, LCP) → Mise en place de la suite de tests (Vitest & Playwright)

---

## 👨‍💻 Auteur

Développé par [MacFly-99](https://github.com/MacFly-99).

<div align="center">

_Fait avec soin et beaucoup de nuances._

</div>
