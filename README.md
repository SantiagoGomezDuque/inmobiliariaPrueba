# Luxury Apartment - 360° Virtual Tour

A high-end, production-ready landing page prototype for real estate companies featuring an immersive 360° apartment tour experience.

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)

## Features

- **Interactive 360° Tour**: Fully functional panoramic viewer with drag navigation, zoom, and touch support
- **Room Navigation**: Seamlessly switch between multiple apartment spaces (Living Room, Kitchen, Bedroom)
- **Responsive Design**: Mobile-first approach, perfectly optimized for all screen sizes
- **Premium UI/UX**: Minimalist, elegant design inspired by luxury real estate websites
- **Smooth Animations**: Powered by Framer Motion for subtle, professional transitions
- **Professional Icons**: Uses Lucide React (no emojis, only professional iconography)
- **Performance Optimized**: Fast loading, smooth interactions, and excellent mobile performance

## Tech Stack

- **React 18.2** - Modern functional components with hooks
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Photo Sphere Viewer** - Professional 360° panoramic image viewer
- **Framer Motion** - Production-ready animation library
- **Lucide React** - Beautiful, consistent icon library

## Project Structure

```
Tour/
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Fullscreen hero section with CTAs
│   │   ├── TourViewer.jsx     # 360° panoramic viewer (core feature)
│   │   ├── Features.jsx       # Apartment specifications and amenities
│   │   ├── Gallery.jsx        # Horizontal scrolling image gallery
│   │   ├── CTA.jsx            # Call-to-action section
│   │   └── Footer.jsx         # Minimalist footer
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles and Tailwind config
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── postcss.config.js          # PostCSS configuration
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn installed
- Modern web browser

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   The application will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized build will be generated in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Component Overview

### 1. Hero Section
- Fullscreen section with background image
- Strong headline and descriptive subtitle
- Primary and secondary CTA buttons
- Smooth entrance animations
- Scroll indicator

### 2. 360 Tour Viewer
- Interactive panoramic viewer using Photo Sphere Viewer library
- Multi-room navigation (Living Room, Kitchen, Bedroom)
- Mouse/touch drag navigation
- Zoom functionality
- Loading states and transitions
- Room information overlay
- Navigation controls

### 3. Features Section
- Key apartment specifications (area, rooms, bathrooms, parking)
- Grid of amenities with professional icons
- Hover effects and smooth animations
- Move-in ready information banner

### 4. Gallery Section
- Horizontal scrollable image gallery
- High-quality placeholder images
- Hover effects with image scaling
- Navigation buttons (desktop)
- Touch-friendly swipe (mobile)

### 5. CTA Section
- Strong call-to-action messaging
- Schedule visit and contact buttons
- Multiple contact methods (phone, WhatsApp, email)
- Trust indicators and statistics
- Business hours information

### 6. Footer
- Company information
- Contact details with icons
- Quick links navigation
- Legal links
- Social media icons
- Copyright information

## Customization

### Replace Placeholder Images

Update the image URLs in the components:

- **Hero background**: [Hero.jsx](src/components/Hero.jsx#L15)
- **360 panoramas**: [TourViewer.jsx](src/components/TourViewer.jsx#L22-L54)
- **Gallery images**: [Gallery.jsx](src/components/Gallery.jsx#L18-L49)

### Update Colors

Modify the color palette in [tailwind.config.js](tailwind.config.js):

```javascript
colors: {
  primary: { /* your colors */ },
  accent: { /* your colors */ }
}
```

### Change Typography

Update fonts in [index.html](index.html) and [tailwind.config.js](tailwind.config.js).

### Configure 360 Viewer

Adjust viewer settings in [TourViewer.jsx](src/components/TourViewer.jsx):

```javascript
const viewerInstance = new Viewer({
  // Customize options here
});
```

## Performance Optimization Tips

1. **Images**: Use optimized, compressed images (WebP format recommended)
2. **Lazy Loading**: Consider lazy loading for gallery images
3. **Code Splitting**: Vite automatically handles this
4. **Minification**: Production build automatically minifies assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design Philosophy

This prototype follows luxury real estate design principles:

- **Minimalism**: Clean, uncluttered interface
- **Premium Feel**: Sophisticated color palette and typography
- **User-Centric**: Intuitive navigation and clear hierarchy
- **Professional**: No emojis, only professional iconography
- **Responsive**: Flawless experience on all devices

## Future Enhancements

Potential improvements for production:

- [ ] Add real 360° panoramic images
- [ ] Implement interactive hotspots in panoramas
- [ ] Add floor plan view
- [ ] Integrate booking/scheduling system
- [ ] Add multi-language support
- [ ] Implement real CRM integration
- [ ] Add video tours
- [ ] Implement property comparison feature

## License

This project is created as a prototype for demonstration purposes.

## Support

For questions or customization requests, please contact your development team.

---

**Built with precision for exceptional real estate experiences** 🏢
