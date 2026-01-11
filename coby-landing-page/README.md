# Coby Landing Page

A modern, interactive landing page for Coby - your Stripe Ops Teammate. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Modern UI Components**: Custom-built React Bits components including SpotlightCard, ShinyText, Magnet, Noise, and Counter
- **Fully Responsive**: Mobile-first design that works on all devices
- **Interactive Elements**: Smooth animations and micro-interactions for an engaging user experience
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS for rapid development and consistent styling

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Custom UI Components** - SpotlightCard, ShinyText, Magnet, Noise, Counter

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

1. Navigate to the project directory:
```bash
cd coby-landing-page
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
coby-landing-page/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── spotlight-card.tsx
│   │   │   ├── shiny-text.tsx
│   │   │   ├── magnet.tsx
│   │   │   ├── noise.tsx
│   │   │   └── counter.tsx
│   │   └── CobyLandingPage.tsx  # Main landing page component
│   ├── lib/
│   │   └── utils.ts         # Utility functions (cn helper)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Component Documentation

### SpotlightCard
An interactive card component with a spotlight effect that follows the cursor.

### ShinyText
Animated text with a gradient shimmer effect.

### Magnet
A magnetic hover effect that attracts elements toward the cursor.

### Noise
Animated film grain effect for visual texture.

### Counter
Animated number counter with intersection observer support.

## Design Philosophy

The landing page follows a "Stripe-clean" design approach:
- High trust, low noise
- Every section answers: What changed? So what? What do I do?
- Professional, minimalist aesthetic
- Clear calls-to-action

## License

All rights reserved © 2026 Coby

## Contact

For questions or access requests: hello@coby.so
