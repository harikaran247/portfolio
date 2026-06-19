# 📚 Component Documentation & Customization Guide

## Component Overview

This guide explains each component and how to customize it for your needs.

---

## 1. Navbar Component
**File:** `src/components/Navbar.jsx`

### Purpose
Responsive navigation header with smooth scroll functionality.

### Features
- Sticky header with glassmorphism
- Mobile hamburger menu
- Theme toggle button (dark/light)
- Smooth scroll to sections
- Active link indicators

### Customization
```jsx
// Change nav items
const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  // Add more items here
];

// Change logo text
<span className="hidden sm:block text-lg font-bold gradient-text">Harikaran</span>
```

### Props
- `scrollToSection` (function) - Callback to scroll to section

---

## 2. Hero Component
**File:** `src/components/Hero.jsx`

### Purpose
Main landing section with animated typing effect and social links.

### Features
- Typing animation for multiple roles
- Animated statistics
- Social media links
- Call-to-action buttons
- Animated background elements
- Scroll indicator

### Customization
```javascript
// In src/data/portfolio.js
personal: {
  name: "Harikaran J",
  title: "Full Stack Developer",
  roles: ["MERN Developer", "Django Developer", ...],
  tagline: "Your custom tagline here"
}
```

### Change Typing Speed
```jsx
// In Hero.jsx, line 8
const typingSpeed = isDeleting ? 50 : 100; // Adjust values
```

### Change Animation Colors
Update primary color in `tailwind.config.js`

---

## 3. About Component
**File:** `src/components/About.jsx`

### Purpose
Personal introduction and professional overview.

### Features
- Animated section header
- About description
- Key highlights with checkmarks
- Quick statistics
- Glassmorphic card design

### Customization
```javascript
// In src/data/portfolio.js
about: {
  description: "Your bio here",
  highlights: [
    "Your highlight 1",
    "Your highlight 2",
    // Add more highlights
  ]
}
```

### Change Card Design
```jsx
// Colors in About.jsx around line 38
<div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 ...">
  // Update gradient colors as needed
</div>
```

---

## 4. Skills Component
**File:** `src/components/Skills.jsx`

### Purpose
Display technical skills with animated progress bars.

### Features
- Animated progress bars
- Categorized skill groups
- Concept tags
- Hover effects
- Staggered animations

### Customization
```javascript
// In src/data/portfolio.js
skills: {
  languages: [
    { name: "JavaScript", level: 90, icon: "JS" },
    // Add more languages
  ],
  frameworks: [
    { name: "React.js", level: 92, icon: "React" },
    // Add more frameworks
  ],
  tools: [
    { name: "Git & GitHub", level: 90, icon: "Git" },
    // Add more tools
  ],
  concepts: ["DSA", "OOPS", ...] // Add your concepts
}
```

### Change Progress Bar Colors
```jsx
// Around line 30 in Skills.jsx
<div className="h-full bg-gradient-to-r from-accent-cyan to-secondary-500 rounded-full">
  // Change colors here
</div>
```

### Change Skill Categories
Add new `SkillCategory` components in the grid.

---

## 5. Projects Component
**File:** `src/components/Projects.jsx`

### Purpose
Showcase featured projects with filtering and details.

### Features
- Project cards with hover effects
- Featured badges
- Technology tags
- Project statistics
- Filter by technology
- Links to GitHub and demos

### Customization
```javascript
// In src/data/portfolio.js
projects: [
  {
    id: 1,
    title: "Your Project Name",
    description: "Short description",
    longDescription: "Detailed description",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/...",
    demo: "https://demo.com/...",
    featured: true,
    stats: {
      commits: "50+",
      lines: "5000+",
      users: "100+"
    }
  }
  // Add more projects
]
```

### Add Filter Categories
```jsx
// Around line 40 in Projects.jsx
{['MERN', 'Java', 'React', 'YOUR_TECH'].map((tech) => (
  // Filter button
))}
```

### Change Card Design
Modify `ProjectCard` component styling around line 8.

---

## 6. Achievements Component
**File:** `src/components/Achievements.jsx`

### Purpose
Display milestones, awards, and coding profile statistics.

### Features
- Achievement cards with icons
- Animated metrics
- Coding profile links
- Timeline-style layout
- Hover effects

### Customization
```javascript
// In src/data/portfolio.js
achievements: [
  {
    title: "Your Achievement",
    description: "Description of achievement",
    date: "2025"
  }
  // Add more achievements
],

stats: {
  projects: 5,
  codeCommits: "500+",
  linesOfCode: "20000+",
  problemsSolved: 950
}
```

### Add Achievement Icons
Update the icon selection around line 8:
```jsx
const icons = [FiAward, FiTarget, FiTrendingUp];
// Add more icons from react-icons
```

---

## 7. Education Component
**File:** `src/components/Education.jsx`

### Purpose
Display education background and certifications.

### Features
- Educational timeline
- Certification cards
- GPA display
- Credential IDs
- Animated connections

### Customization
```javascript
// In src/data/portfolio.js
education: [
  {
    school: "School Name",
    degree: "Degree",
    duration: "2024 - 2028",
    gpa: "7.55 / 10",
    highlights: ["Achievement 1", "Achievement 2"]
  }
  // Add more education
],

certifications: [
  {
    title: "Certification Name",
    issuer: "Issuer",
    date: "2025",
    credentialId: "ID-123",
    url: "https://certificate.url"
  }
  // Add more certifications
]
```

### Change Timeline Colors
Modify gradient colors in the timeline connector around line 28.

---

## 8. Contact Component
**File:** `src/components/Contact.jsx`

### Purpose
Contact information and message form.

### Features
- Contact form with validation
- Multiple contact methods
- Availability status
- Form submission handling
- Success feedback

### Customization
```javascript
// In src/data/portfolio.js
personal: {
  phone: "+91 7338923116",
  email: "your.email@example.com",
  location: "Your Location"
}

// Add email service integration in Contact.jsx
// Update form submission handler around line 15
```

### Connect Email Service
1. Install email package: `npm install emailjs-com`
2. Configure in Contact.jsx:
```jsx
import emailjs from 'emailjs-com';

// Initialize with your service ID
emailjs.init('YOUR_SERVICE_ID');

// Update handleSubmit function
```

---

## 9. Footer Component
**File:** `src/components/Footer.jsx`

### Purpose
Footer with navigation, social links, and back-to-top button.

### Features
- Quick navigation links
- Social media links
- Back-to-top button (sticky)
- Copyright information
- Responsive layout

### Customization
```jsx
// Update footer links around line 40
{['Home', 'About', 'Projects', 'Contact'].map((item) => (
  // Add or remove items as needed
))}

// Update copyright year (automatic)
const currentYear = new Date().getFullYear();
```

### Change Social Links
Update in `src/data/portfolio.js` social section.

---

## 10. Particles Component
**File:** `src/components/Particles.jsx`

### Purpose
Animated canvas background with floating particles.

### Features
- Particle animation
- Connection lines
- Responsive sizing
- Color variations
- Smooth transitions

### Customization
```jsx
// Change particle count (around line 16)
const particleCount = Math.min(50, Math.floor(window.innerWidth / 20));
// Lower = fewer particles, higher = more particles

// Change particle colors (around line 30)
this.color = ['#06b6d4', '#a855f7', '#ec4899'][...];
// Change hex colors to match your theme

// Change particle speed (around line 33)
this.vx = (Math.random() - 0.5) * 0.5;
this.vy = (Math.random() - 0.5) * 0.5;
// Lower = slower, higher = faster

// Change connection distance (around line 46)
const distance = 100;
// Lower = closer connections, higher = farther connections
```

---

## Styling & Theming

### Global Classes
- `.card-glass` - Glassmorphic card
- `.gradient-text` - Gradient text effect
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.neon-border` - Neon glow border

### Color Variables
```javascript
// In tailwind.config.js
colors: {
  primary: { /* Cyan colors */ },
  secondary: { /* Purple colors */ },
  accent: {
    cyan: '#06b6d4',
    pink: '#ec4899',
    lime: '#84cc16'
  }
}
```

---

## Animation Reference

### Available Animation Variants
Defined in `src/utils/animations.js`:
- `fadeInUp` - Fade and slide up
- `fadeInDown` - Fade and slide down
- `fadeInLeft` - Fade and slide left
- `fadeInRight` - Fade and slide right
- `scaleIn` - Scale in effect
- `slideIn` - Slide in effect
- `rotateIn` - Rotate in effect
- `staggerContainer` - Container for staggered children
- `staggerItem` - Child item in stagger

### Use in Components
```jsx
<motion.div
  variants={fadeInUp}
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
>
  Content here
</motion.div>
```

---

## Performance Tips

1. **Lazy Load Components**
```jsx
const Hero = React.lazy(() => import('./components/Hero'));
```

2. **Optimize Images**
- Use WebP format
- Compress before adding
- Use optimized dimensions

3. **Reduce Animation Complexity**
- Disable some animations on mobile
- Use CSS animations instead of JS where possible
- Limit particle count on slow devices

4. **Code Splitting**
- Keep components small
- Use dynamic imports for heavy components

---

## Common Customizations

### Change Primary Color Theme
1. Update `tailwind.config.js` colors
2. Update accent color in CSS
3. Update particle colors
4. Update gradient definitions

### Add New Section
1. Create component file in `src/components/`
2. Import in `App.jsx`
3. Add ref for scroll navigation
4. Add to portfolio data if needed

### Modify Font
Update in `index.html` or `index.css`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont..." rel="stylesheet">
```

### Change Section Spacing
Modify in `index.css`:
```css
section {
  @apply py-20 px-4; /* Adjust py value for spacing */
}
```

---

## Troubleshooting

### Animations Not Working
- Check Framer Motion is imported
- Verify animation variants spelling
- Check viewport settings
- Clear browser cache

### Styling Issues
- Verify Tailwind classes are correct
- Check for conflicting CSS
- Clear dist and rebuild
- Check tailwind.config.js paths

### Mobile Issues
- Test with actual mobile device
- Check responsive breakpoints
- Verify touch events work
- Test form inputs on mobile

---

**For more help, refer to the main README.md file.**
