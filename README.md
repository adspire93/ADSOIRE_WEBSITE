# ADOSIRE - Digital Marketing Agency Website

A modern, responsive digital marketing agency website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Modern dark theme with gradient effects
- Glass-morphism UI design
- Fully responsive layout
- AI-powered solutions showcase
- Service offerings grid
- Industry expertise sections
- Client testimonials
- Optimized for Vercel deployment

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Option 3: Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ADSOIRE_WEBSITE)

## Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navigation.tsx   # Header navigation
│   ├── Hero.tsx         # Hero section
│   ├── Partners.tsx     # Technology partners
│   ├── Services.tsx     # Services grid
│   ├── Industries.tsx   # Industry sections
│   ├── Testimonials.tsx # Client testimonials
│   └── Footer.tsx       # Footer
└── public/              # Static assets
```

## Customization

To customize the brand colors, edit `tailwind.config.ts`:

```typescript
colors: {
  primary: '#36AAD9',    // Cyan blue
  secondary: '#8571F4',  // Purple
}
```

## License

All rights reserved © 2025 ADOSIRE
