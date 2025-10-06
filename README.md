# Ayura - Ayurveda e Benessere

A stunning, high-class React website for Ayura wellness center, built with modern technologies and optimized for Netlify deployment.

## 🌟 Features

- **Modern Design**: Elegant, responsive design with warm earthy colors matching the Ayura brand
- **Smooth Animations**: Beautiful transitions and hover effects for a premium feel
- **Service Showcase**: Comprehensive display of all 9 Ayurvedic massage services
- **Contact Integration**: WhatsApp integration for easy booking
- **SEO Optimized**: Fast loading, semantic HTML, and mobile-first approach
- **Easy Deployment**: One-click deployment to Netlify

## 🛠️ Tech Stack

- **React** - UI framework
- **Vite** - Build tool for blazing fast development
- **Tailwind CSS v4** - Utility-first CSS framework
- **Netlify** - Deployment platform

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 📦 Deployment to Netlify

### Option 1: Netlify CLI (Recommended)

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy to Netlify:
```bash
netlify deploy --prod
```

### Option 2: Netlify Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Netlify](https://netlify.com) and sign in
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Netlify will auto-detect the settings from `netlify.toml`
6. Click "Deploy"

### Build Settings (Auto-configured)

The `netlify.toml` file contains:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Redirects**: SPA routing support

## 🎨 Brand Colors

- **Cream**: `#F4D8C4` - Light, warm background
- **Terracotta**: `#B35D50` - Primary brand color
- **Amber**: `#E18F00` - Accent highlights
- **Rust**: `#B9462F` - Interactive elements
- **Burgundy**: `#872121` - Deep accents
- **Neutral Light**: `#FAF8F5` - Background
- **Neutral Dark**: `#3A2E28` - Text

## 📱 Sections

1. **Hero** - Eye-catching banner with call-to-action
2. **About** - Brand story and values (Chi Siamo)
3. **Services** - All 9 massage services with details (Servizi)
4. **Contact** - Booking form with WhatsApp integration (Contatti)
5. **Footer** - Social links and contact information

## 📧 Contact Integration

The contact form automatically opens WhatsApp with a pre-filled message containing:
- Customer name
- Selected service
- Contact information
- Custom message

## 🔧 Customization

### Update Contact Information

Edit the following files to update contact details:
- `src/components/Hero.jsx` - Phone and address
- `src/components/Contact.jsx` - Phone, email, WhatsApp number
- `src/components/Footer.jsx` - All contact info

### Add/Edit Services

Edit `src/components/Services.jsx` and update the `services` array.

### Change Colors

Modify the theme variables in `src/index.css` under `@theme`.

## 📄 License

© 2025 Ayura - Ayurveda e Benessere. All rights reserved.

## 🙏 Credits

Developed for Ayura wellness center in Rome, Italy.
