import React, { useState } from 'react';
import Hero from './components/Hero';
import TourViewer from './components/TourViewer';
import Features from './components/Features';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const [showTour, setShowTour] = useState(false);

  const handleStartTour = () => {
    setShowTour(true);
    // Smooth scroll to tour section
    setTimeout(() => {
      document.getElementById('tour-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <Hero onStartTour={handleStartTour} />
      <TourViewer showTour={showTour} />
      <Features />
      <Gallery />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
