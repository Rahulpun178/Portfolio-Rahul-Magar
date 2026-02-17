# Rahul Pun - Professional Portfolio Website

## Overview
A complete, production-ready portfolio website for Rahul Pun, a Mobile & Computer Repair Technician and Retail Operations Manager based in Sydney, Australia.

## Features
✅ **6 Pages**: Home, About, Resume, Services, Projects, Contact
✅ **Fully Responsive**: Mobile-first design (320px+, 768px+, 1024px+)
✅ **W3C Valid**: Semantic HTML5 with proper structure
✅ **WCAG 2.1 AA Compliant**: Full keyboard navigation, ARIA labels, screen reader support
✅ **Dynamic Content**: Fetch API integration for projects
✅ **Zero Dependencies**: Vanilla JavaScript, optimized CSS, no frameworks
✅ **Modern Design**: Professional gradient themes, smooth animations
✅ **Print-Friendly**: Optimized print styles for PDF export

## File Structure
```
portfolio/
├── index.html              # Homepage with hero and stats
├── about.html              # Professional journey and values
├── resume.html             # Interactive timeline and CV
├── services.html           # Skills and services with progress bars
├── projects.html           # Portfolio with filtering
├── contact.html            # Contact form with validation
├── css/
│   └── styles.css          # Comprehensive stylesheet (1500+ lines)
├── js/
│   ├── main.js             # Navigation, forms, utilities
│   └── projects.js         # Dynamic project loading
├── assets/
│   └── data/
│       └── projects.json   # Project data
└── README.md               # This file
```

## Setup Instructions

### 1. Local Development
Simply open `index.html` in your browser. No build process required!

```bash
cd portfolio
# Open index.html in your browser
```

### 2. GitHub Pages Deployment
1. Create a new repository named `portfolio`
2. Upload all files maintaining the directory structure
3. Go to Repository Settings > Pages
4. Select "Deploy from a branch" → main branch
5. Your site will be live at `https://yourusername.github.io/portfolio`

### 3. Customization
- **Colors**: Edit CSS variables in `:root` selector in `css/styles.css` (lines 1-40)
- **Content**: Update text in HTML files
- **Images**: Replace `.image-placeholder` divs with `<img>` tags in `assets/images/`
- **Projects**: Modify `assets/data/projects.json` or data in `js/projects.js`
- **Contact Email**: Update `mailto:` links in `contact.html`

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features
- Skip navigation link (top-left, focus visible)
- ARIA labels and roles on all interactive elements
- Full keyboard navigation support
- Focus indicators on all interactive elements
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<footer>`, etc.)
- Alt text ready for images
- Color contrast WCAG AA compliant (4.5:1+ for text)
- Form labels properly associated with inputs
- Error messages with role="alert"
- Progress bars with role="progressbar" and aria-valuenow

## Performance
- No external JavaScript frameworks
- Minimal external dependencies (Google Fonts only)
- CSS variables for maintainability
- Optimized images (lazy loading ready)
- Minimal JavaScript footprint (~5KB)
- Mobile-first responsive design
- Smooth animations with hardware acceleration

## Responsive Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## Key Components

### Header & Navigation
- Fixed header with glassmorphism effect
- Mobile hamburger menu with smooth animations
- Sticky tab navigation on filter sections

### Hero Section
- Gradient text and background patterns
- Call-to-action buttons
- Professional photo placeholder

### Form Validation
- Real-time validation on blur
- Client-side validation on submit
- Custom error messages
- Success state display
- Accessibility: aria-invalid, aria-describedby

### Timeline
- Interactive experience timeline
- Vertical line animation
- Achievements section
- Responsive grid layout

### Project Filtering
- Dynamic filter buttons
- Category-based filtering
- Smooth transitions

## Color Scheme
- **Primary**: #1e3a8a (Deep Blue)
- **Accent**: #0891b2 (Cyan)
- **Text**: #1f2937 (Dark Gray)
- **Background**: #ffffff (White)
- **Secondary BG**: #f3f4f6 (Light Gray)

## Typography
- **Primary Font**: Inter (Google Fonts)
- **Mono Font**: JetBrains Mono (Google Fonts)
- **Font Weights**: 400, 500, 600, 700

## CSS Features
- CSS Custom Properties (Variables) for theming
- Flexbox and CSS Grid layouts
- Modern animations with transitions
- Media queries for responsive design
- Print media styles
- Reduced motion support

## JavaScript Features
- Mobile menu toggle with accessibility
- Scroll event listeners (passive)
- Form validation with real-time feedback
- Smooth scroll behavior
- Dynamic project rendering
- Intersection Observer for animations
- Keyboard event handling (Escape key)

## Print Style
Press Ctrl+P (or Cmd+P on Mac) to print/save as PDF. The page automatically hides navigation and footer for clean printing.

## Development Notes
- No build process required
- Pure HTML5, CSS3, and Vanilla JavaScript
- Responsive design tested on various devices
- WCAG 2.1 Level AA accessibility compliance
- Optimized for search engines (semantic HTML, meta tags)

## Future Enhancements
- Add blog section with markdown support
- Integrate email service (Formspree, EmailJS)
- Add dark mode toggle
- Add animations with Intersection Observer
- Implement service worker for offline support
- Add analytics tracking

## Contact & Support
For customization or questions:
- **Email**: rahulpun178@gmail.com
- **Phone**: +61 415 587 990
- **Location**: Sydney, NSW, Australia
- **LinkedIn**: linkedin.com/in/rahul-pun366b51151

## License
© 2024 Rahul Pun. All rights reserved.
