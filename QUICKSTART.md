# Quick Start Guide

## What You Got

A professional React portfolio with advanced animations:
- ✅ All your projects and skills from your current site
- ✅ **Framer Motion** animations (scroll reveals, parallax, hover effects)
- ✅ Animated gradient backgrounds
- ✅ Floating particle effects
- ✅ Scroll progress indicator
- ✅ Interactive project cards with gradient glow effects
- ✅ Staggered content reveals
- ✅ Smooth micro-interactions on all elements
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Professional black theme with blue/purple/pink gradients
- ✅ Production status indicators for deployed projects

## To Run Locally (3 steps)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start dev server:**
   ```bash
   npm run dev
   ```

3. **Open browser to:** http://localhost:5173

## To Deploy to GitHub Pages

1. **Update `vite.config.js`** - Change base to your repo name:
   ```javascript
   base: '/your-repo-name/'
   ```

2. **Add to package.json** under "scripts":
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages** in repo settings → Pages → Source: gh-pages branch

## File Structure

```
portfolio/
├── src/
│   ├── Portfolio.jsx    # Main component (edit this for content)
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite config
├── tailwind.config.js   # Tailwind config
└── README.md            # Full documentation
```

## To Customize

Open `src/Portfolio.jsx` and edit:
- **projects** array (line 12) - Add/remove/update projects
- **skills** object (line 6) - Update your skills
- **GitHub links** - Update to your actual GitHub URL
- **Contact info** - Add email, LinkedIn, etc.

## Need Help?

- Vite docs: https://vitejs.dev
- React docs: https://react.dev
- Tailwind docs: https://tailwindcss.com
