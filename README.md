# HueLab

<div align="center">

### A premium, responsive digital art discovery experience

[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=FFFFFF)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=FFFFFF)](https://tailwindcss.com/)
[![Lucide](https://img.shields.io/badge/Lucide_React-Icons-F56565)](https://lucide.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-181717?logo=github&logoColor=FFFFFF)](https://thkatrak.github.io/HueLab/)

**Discover. Collect. Support. Be inspired.**

[View Live Project](https://thkatrak.github.io/HueLab/) · [Explore the Source](https://github.com/thkatrak/HueLab)

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [About the Project](#about-the-project)
- [Key Highlights](#key-highlights)
- [Features](#features)
- [Screens and Experience](#screens-and-experience)
- [Technical Skills Demonstrated](#technical-skills-demonstrated)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Responsive Design](#responsive-design)
- [Accessibility and Interaction](#accessibility-and-interaction)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Project Strengths](#project-strengths)
- [Future Roadmap](#future-roadmap)
- [Author](#author)

---

## Project Overview

**HueLab** is a modern digital art and creator-focused landing experience designed to showcase artwork, featured artists, art collections, and trending creative works. The interface presents a polished visual concept for a digital marketplace or art community, combining editorial layout choices with marketplace-inspired components.

The project translates a premium design direction into a functional React application. It emphasizes strong visual hierarchy, carefully balanced spacing, large typography, expressive imagery, soft cards, restrained color, and an intentionally cohesive creative identity.

This is a front-end portfolio project developed to demonstrate practical skills in:

- Component-based interface development
- Responsive web design
- Modern JavaScript and React patterns
- Tailwind CSS utility-first styling
- UI animation and motion design
- Reusable content structures
- Interactive state management
- Cross-screen usability
- Static deployment with GitHub Pages

---

## About the Project

HueLab explores how a digital art platform can feel aspirational, accessible, and visually engaging at the same time. Rather than presenting a dense catalog, it uses curated sections to guide visitors through the creative experience:

1. **Discover** the platform and its central purpose.
2. **Meet** featured artists and creators.
3. **Explore** popular art styles and trending collections.
4. **Join** a global art community.
5. **Browse** trending artwork and express appreciation.
6. **Stay updated** through an integrated newsletter interface.

The result is a focused, brand-ready interface that could act as the foundation for a full digital marketplace, creator platform, or NFT discovery application.

---

## Key Highlights

- **Modern React architecture** built with reusable, section-based components
- **Responsive layouts** designed for mobile, tablet, and desktop screens
- **Premium visual direction** with strong typography and a curated neutral palette
- **Continuous marquee experiences** for featured creators and trending artwork
- **Interactive favorites** using React state
- **Custom desktop cursor** with hover-aware scaling
- **Smooth in-page navigation** across desktop and mobile menus
- **Accessible controls** with meaningful labels and keyboard-visible focus states
- **Lucide icon system** for clear, consistent interface iconography
- **Tailwind CSS 4 styling** for scalable and maintainable layout work
- **GitHub Pages deployment** using Vite base-path configuration

---

## Features

### Immersive Hero Experience

The landing section combines a full-bleed visual, prominent title, concise value proposition, and a clear call to action. It establishes the HueLab brand immediately while directing the visitor toward the collection experience.

### Featured Artist Showcase

A horizontally looping artist section presents creators in polished profile cards. Each card includes artist imagery, item counts, and an action control, creating an engaging showcase without overwhelming the page.

### Collection Discovery

The collections section brings a curated artwork image and a list of popular styles into one cohesive layout. Categories such as Abstract, 3D Art, Minimalism, and Fantasy make the discovery process easy to scan.

### Community Call to Action

A dedicated community banner communicates HueLab's social and cultural value, encouraging creators and collectors to participate in the platform.

### Trending Artwork Carousel

The trending section uses a duplicated card loop to create seamless automatic movement. Each artwork card includes creator imagery, title, ETH price, and a fully interactive like control.

### Interactive Navigation

The fixed header provides section-based navigation and adapts for smaller screens. Navigation state is reflected visually, and calls to action scroll smoothly to the relevant content.

### Custom Cursor

On devices with a fine pointer, HueLab replaces the conventional cursor with a mix-blend cursor that enlarges when positioned over interactive elements.

### Newsletter Interface

A compact footer newsletter form demonstrates a complete user-facing data entry pattern. The form prevents a page refresh on submission and is ready to be connected to an email or API service.

---

## Screens and Experience

### Hero

- Large editorial headline
- Curated hero artwork
- Collection call to action
- Community and collection statistics

### Artists

- Featured creator heading
- Continuous artist carousel
- Profile and item-count information
- Individual artist action controls

### Collections

- Trending collection introduction
- Featured artwork display
- Popular style list
- Direct collection navigation controls

### Community

- Full-width promotional banner
- Strong community-oriented message
- Join-community call to action

### Trending Items

- Continuous artwork marquee
- Creator avatars
- Artwork title and price
- Interactive like state

### Footer

- Brand identity
- Social and community links
- Newsletter input
- Developer attribution

---

## Technical Skills Demonstrated

### Front-End Development

- Built a complete interface with React 19 functional components
- Used composable section and card components
- Maintained local UI state with React hooks
- Organized components into logical feature folders
- Connected UI events to smooth navigation and in-app behavior

### Modern Styling

- Implemented layouts with Tailwind CSS 4
- Combined utility-first styling with focused global CSS
- Designed consistent spacing, radius, typography, and color systems
- Added responsive breakpoints for mobile and desktop devices
- Used gradients, glass effects, shadows, and image overlays appropriately

### UI and Motion Engineering

- Created infinite CSS marquee animations
- Added hover, active, and focus transitions
- Implemented a device-aware custom cursor
- Preserved reduced-motion accessibility preferences
- Used mix-blend and backdrop-filter effects selectively

### Responsive and Mobile-First Thinking

- Adapted navigation for desktop and mobile layouts
- Changed card and section dimensions across breakpoints
- Limited horizontal overflow and handled small-screen content safely
- Designed touch-friendly controls for narrower displays

### Accessibility Awareness

- Used semantic buttons, navigation, sections, forms, and labels
- Added `aria-label`, `aria-pressed`, and `aria-hidden` attributes where appropriate
- Included visible keyboard focus styling
- Provided descriptive alternative text for meaningful images
- Included a reduced-motion media query

### Build and Deployment

- Configured Vite for development and production builds
- Configured the `/HueLab/` base path for GitHub Pages
- Added build and deployment scripts
- Used `gh-pages` for static deployment

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-driven application structure and UI state |
| Vite 8 | Fast development server and production bundling |
| Tailwind CSS 4 | Utility-first styling and responsive layout |
| Lucide React | Lightweight, consistent SVG icon components |
| JavaScript ES Modules | Application logic and component exports |
| CSS | Global resets, motion, cursor behavior, and breakpoints |
| GitHub Pages | Public static hosting |
| gh-pages | Automated deployment to the repository Pages branch |

---

## Project Architecture

```text
src/
├── assets/
│   └── ProjectImgs/
│       ├── avatars/
│       └── trending/
├── Components/
│   ├── CustomCursor.jsx
│   ├── section1/
│   │   └── Section1.jsx
│   ├── section2/
│   │   ├── Section2.jsx
│   │   └── Card.jsx
│   ├── section3/
│   │   └── Section3.jsx
│   ├── section4/
│   │   └── Section4.jsx
│   ├── section5/
│   │   ├── Section5.jsx
│   │   └── Card.jsx
│   └── section6/
│       └── Section6.jsx
├── App.jsx
├── index.css
└── main.jsx
```

### Component Approach

- `App.jsx` coordinates the complete page experience.
- `CustomCursor.jsx` manages pointer position and interactive cursor behavior.
- `Section1` through `Section6` divide the page into focused, maintainable content areas.
- Reusable cards under the artist and trending sections keep presentation consistent.
- Shared Tailwind patterns and global CSS provide visual continuity across components.

---

## Responsive Design

HueLab adapts across multiple screen sizes:

| Screen Size | Experience |
|---|---|
| Mobile | Compact navigation, stacked content, touch-friendly controls |
| Tablet | Flexible card layouts and expanded content areas |
| Desktop | Fixed header, broad editorial sections, larger artwork cards |

The layout uses Tailwind breakpoints and focused global CSS to prevent unwanted horizontal overflow. Custom carousels remain contained within their parent sections, while responsive card dimensions preserve visual quality.

---

## Accessibility and Interaction

HueLab includes the following accessibility-oriented choices:

- Semantic page and navigation structure
- Buttons with explicit types
- Descriptive accessible names for icon-only actions
- Focus-visible outlines for keyboard navigation
- `aria-pressed` state for the artwork favorite control
- Decorative cursor and repeated decorative imagery marked appropriately
- Reduced-motion support for users who prefer limited animation
- Form labels associated with their input

> The current newsletter, wallet, search, social, and marketplace controls are designed as polished UI concepts and are ready for future API or service integration.

---

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/) 20 or later
- npm, Yarn, pnpm, or another compatible package manager

### Installation

Clone the repository:

```bash
git clone https://github.com/thkatrak/HueLab.git
cd HueLab
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173/HueLab/
```

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production output locally:

```bash
npm run preview
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the optimized production application |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the project |
| `npm run deploy` | Builds and publishes the app to GitHub Pages |

---

## Deployment

HueLab is configured for deployment with GitHub Pages.

The project uses:

- Vite's `base: '/HueLab/'` setting
- The `homepage` value in `package.json`
- `gh-pages` for publishing the generated `dist` directory

Deploy with:

```bash
npm run deploy
```

Live deployment:

**https://thkatrak.github.io/HueLab/**

---

## Project Strengths

### Strong Visual Identity

HueLab uses a cohesive combination of neutral surfaces, soft lavender, deep charcoal, light pastels, and large editorial typography to establish a memorable creative brand.

### Curated Presentation

The content is grouped into intentional discovery stages rather than one large, difficult-to-scan interface. This improves clarity and gives the project a premium editorial feel.

### Practical Component Reuse

Cards, section layouts, buttons, imagery, and content structures are divided into reusable React components, making future feature expansion more straightforward.

### Real Interface Behavior

The project does more than display static artwork: smooth navigation, active menu state, continuous marquees, custom cursor behavior, and like interactions provide a complete front-end experience.

### Performance-Conscious Static Delivery

Vite creates optimized static assets, while the GitHub Pages setup provides fast, portable hosting without requiring a custom server.

### Portfolio Readiness

HueLab demonstrates design implementation, component architecture, responsive styling, motion design, and deployment skills within a complete, presentation-ready project.

---

## Future Roadmap

Possible next steps for extending HueLab into a production platform include:

- Connect artwork and artist data to a CMS or REST API
- Add dynamic collection and artist detail pages
- Implement artwork search and filtering
- Add sorting for price, popularity, and newest listings
- Create dedicated artwork detail and bidding views
- Integrate a wallet provider and blockchain network
- Implement authentication and user profiles
- Persist likes and collections in a database
- Connect the newsletter form to an email service
- Add loading, empty, and error states
- Add automated component and interaction tests
- Improve SEO and social preview metadata
- Add internationalization support

---

## Author

**Designed and Developed by [thkatrak](https://github.com/thkatrak)**

HueLab is a portfolio showcase project created to demonstrate modern React development, responsive UI engineering, visual design implementation, interaction design, and production deployment.

<div align="center">

**If you find this project useful or inspiring, consider giving it a star on GitHub.**

</div>