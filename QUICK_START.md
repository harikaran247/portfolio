# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```
Your portfolio will be available at `http://localhost:3000`

### Step 3: Customize Your Content
Edit `/src/data/portfolio.js` to update:
- Your name and contact info
- Social media links (GitHub, LinkedIn)
- Project descriptions
- Skills and proficiency levels
- Education and certifications
- Achievements

## 🎨 Customization Quick Reference

### Change Social Links
File: `src/data/portfolio.js` (line 5-12)
```javascript
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  email: "mailto:your.email@example.com",
  phone: "tel:+919876543210"
}
```

### Update Color Scheme
File: `tailwind.config.js` (theme.extend.colors)
- Primary: `#06b6d4` (cyan) → change in colors section
- Secondary: `#a855f7` (purple) → change in colors section
- Accent: Pink, lime, pink → customize as needed

### Modify Animation Speed
File: `src/utils/animations.js`
- Change `duration` values to speed up/slow down
- Adjust `delay` for stagger effects

### Update Project Information
File: `src/data/portfolio.js` (projects array)
- Add your actual GitHub links
- Add demo URLs
- Update descriptions
- Change technology tags
- Modify feature images (placeholder paths)

## 📦 Build for Production

```bash
npm run build
```
This creates an optimized `dist` folder ready for deployment.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Option 2: Netlify
1. Build: `npm run build`
2. Connect `dist` folder to Netlify
3. Deploy automatically on push

### Option 3: GitHub Pages
1. Update homepage in package.json
2. Run: `npm run deploy`

## 📝 Important URLs to Update

1. **Portfolio Data** - `src/data/portfolio.js`
   - [ ] Update email address
   - [ ] Update phone number
   - [ ] Update GitHub URL
   - [ ] Update LinkedIn URL
   - [ ] Add project demo URLs

2. **Environment Variables** - `.env.local` (optional)
   - [ ] Copy from `.env.example`
   - [ ] Fill in your values if using API services

## 🎯 After Deployment

1. Test all links work
2. Check mobile responsiveness
3. Test form submission (if using backend)
4. Verify social links are correct
5. Check Google Analytics (if configured)

## ⚡ Performance Tips

- Use optimized images (WebP format preferred)
- Compress images before adding to project
- Update favicon in `index.html`
- Test performance with Lighthouse
- Monitor bundle size with Vite analyzer

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- --port 3001
```

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Styles not loading?
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check Tailwind content paths in config

## 📞 Need Help?

- Check README.md for detailed documentation
- Review component comments for customization tips
- Verify all social links are correct
- Test on multiple browsers

---

**Happy Building! 🎉**
