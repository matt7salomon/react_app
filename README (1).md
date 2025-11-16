# Matt Salomon Portfolio

**Enterprise-grade React portfolio** with advanced Framer Motion animations and professional design.

## ✨ Advanced Features

- 🎬 Cinematic scroll-triggered animations
- 🎨 Animated gradient backgrounds with morphing effects
- ✨ Floating particle system
- 📊 Scroll progress indicator
- 🎯 Advanced hover states and micro-interactions
- 💫 Staggered content reveals
- 🌈 Individual gradient themes for each project
- 📱 Fully responsive with touch-optimized interactions
- ⚡ GPU-accelerated, performance-optimized animations

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Deployment to GitHub Pages

### Option 1: Using Vite GitHub Pages Plugin

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `vite.config.js` with your repo name:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/'  // Replace with your GitHub repo name
})
```

3. Add deploy scripts to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

4. Deploy:
```bash
npm run deploy
```

### Option 2: Manual GitHub Pages Deploy

1. Build the project:
```bash
npm run build
```

2. The `dist` folder contains your static files. Push these to the `gh-pages` branch or configure GitHub Pages to serve from your main branch `/docs` folder.

## Features

- **Professional Design**: Enterprise-grade black theme with gradient accents
- **Advanced Animations**: Framer Motion-powered interactions throughout
- **Scroll Effects**: Progress bar, parallax, and reveal animations
- **Interactive Projects**: 8 featured projects with unique gradient themes
- **Comprehensive Skills**: Organized by category with icons
- **Performance**: GPU-accelerated, optimized animations
- **Responsive**: Touch-optimized for all devices
- **Production-Ready**: Clean code, proper structure

## Tech Stack

- **React 18** - Latest React with hooks
- **Vite** - Lightning-fast build tool
- **Framer Motion** - Advanced animation library
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icon system

## Animation Highlights

See [FEATURES.md](./FEATURES.md) for detailed documentation of all animations and effects.

Key animations include:
- Scroll progress bar with spring physics
- Floating particle system in hero
- Scroll-triggered content reveals
- Project cards with gradient glow effects
- Staggered text and element animations
- Interactive hover states on all elements

## Customization

Edit `src/Portfolio.jsx` to update:
- Projects array
- Skills object
- Contact information
- Social links
