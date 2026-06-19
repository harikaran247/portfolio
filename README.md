# Harikaran J - Professional Portfolio Website

> A modern, visually stunning portfolio website for a Full Stack Developer featuring glassmorphism design, smooth animations, and responsive layout.

## 🎨 Features

### Design & UI
- **Dark Theme with Glassmorphism** - Modern glass-like components with transparency and blur effects
- **Neon Accents** - Blue and purple gradient color scheme with cyan highlights
- **Smooth Animations** - Built with Framer Motion for fluid transitions and interactions
- **Fully Responsive** - Optimized for mobile, tablet, and desktop screens
- **Modern UI/UX Trends** - Cards, hover effects, parallax scrolling, and smooth transitions

### Interactive Elements
- **Typing Animation** - Animated role switching in hero section
- **Floating Particles** - Animated background particles with connections
- **Scroll Reveal Animations** - Elements animate in as you scroll
- **Hover Effects** - Interactive project cards and skill bars
- **Loading Animations** - Smooth loading states for forms
- **Back-to-Top Button** - Floating action button that appears on scroll
- **Smooth Scrolling** - Navigation with smooth scroll behavior

### Sections

#### 1. **Hero Section**
- Animated typing effect for multiple roles
- Social media links (GitHub, LinkedIn, Email, Phone)
- Statistics showcase
- Call-to-action buttons

#### 2. **About Section**
- Personal introduction and career highlights
- Visual card with achievements overview
- Quick statistics

#### 3. **Skills Section**
- Animated progress bars for technical skills
- Categorized by Languages, Frameworks, and Tools
- Core concepts and expertise tags

#### 4. **Projects Section**
- Featured project cards with hover effects
- Technology stack display
- Project statistics (commits, lines of code, users)
- Filter by technology
- Links to GitHub and live demos

#### 5. **Achievements Section**
- Achievement cards with icons
- Performance metrics
- Coding profile links (LeetCode, Skillrack)

#### 6. **Education Section**
- Timeline view of educational background
- Certifications display
- GPA and highlights

#### 7. **Contact Section**
- Contact form with validation
- Multiple contact methods (phone, email)
- Availability status

#### 8. **Footer**
- Quick navigation links
- Social media links
- Back-to-top button
- Copyright information

## 🛠 Tech Stack

- **Frontend Framework** - React 18.2
- **Styling** - Tailwind CSS 3.3
- **Animations** - Framer Motion 10.16
- **Icons** - React Icons 5.1
- **Build Tool** - Vite
- **Smooth Scrolling** - React Scroll 1.9
- **Graph Animation** - GSAP 3.12

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.jsx              # Hero section with typing animation
│   │   ├── About.jsx             # About section
│   │   ├── Skills.jsx            # Skills with progress bars
│   │   ├── Projects.jsx          # Project cards and showcases
│   │   ├── Achievements.jsx      # Achievements and milestones
│   │   ├── Education.jsx         # Education and certifications
│   │   ├── Contact.jsx           # Contact form
│   │   ├── Navbar.jsx            # Navigation header
│   │   ├── Footer.jsx            # Footer with links
│   │   └── Particles.jsx         # Animated particle background
│   ├── data/
│   │   └── portfolio.js          # All portfolio content data
│   ├── utils/
│   │   └── animations.js         # Framer Motion animation variants
│   ├── App.jsx                   # Main App component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles and Tailwind
├── index.html                    # HTML template
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vite.config.js                # Vite configuration
├── package.json                  # Dependencies and scripts
└── .gitignore                    # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository** (or extract the project files)
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will start at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

   This creates an optimized build in the `dist` folder.

## 🎯 Customization

### Update Portfolio Information

Edit `/src/data/portfolio.js` to update:
- Personal information
- Skills and proficiency levels
- Projects and descriptions
- Education and certifications
- Achievements and statistics
- Social media links

### Modify Colors and Styling

The color scheme is defined in `tailwind.config.js`:
- Primary colors: Cyan and Purple
- Accent colors: Pink and Lime
- Dark theme colors: Various shades

Update the theme colors under `theme.extend.colors`.

### Change Animations

Animation variants are in `/src/utils/animations.js`. Customize timing, duration, and effects as needed.

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- **Mobile** - Small screens (< 640px)
- **Tablet** - Medium screens (640px - 1024px)
- **Desktop** - Large screens (> 1024px)

## 🌐 Deployment

### Deploy on Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. Follow the prompts to deploy your portfolio

### Deploy on Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Connect to Netlify**
   - Visit [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Select your repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

### Deploy on GitHub Pages

1. **Update package.json** - Add homepage field:
   ```json
   "homepage": "https://yourusername.github.io"
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Update package.json scripts**:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## ⚡ Performance Optimization

- **Code Splitting** via lazy loading with React.lazy
- **Image Optimization** - Use optimized images
- **CSS Purging** - Tailwind removes unused CSS in production
- **Bundle Analysis** - Use Vite's build analysis

## 🔧 Environment Variables

Create a `.env.local` file for any sensitive data:
```env
VITE_API_URL=your_api_url_here
VITE_EMAIL_SERVICE_ID=your_email_service_id
```

## 📝 SEO Optimization

The portfolio includes:
- Meta tags in `index.html`
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Open Graph meta tags

## ♿ Accessibility

- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Feel free to customize and enhance the portfolio for your own use.

## 📄 License

This project is open source and available for personal use.

## 📞 Support

For any issues or questions:
- Email: harikaran.j2024it@sece.ac.in
- Phone: +91 7338923116

## 🎉 Credits

Built with React, Tailwind CSS, and Framer Motion by Harikaran J

---

**Last Updated:** April 2026
**Version:** 1.0.0
