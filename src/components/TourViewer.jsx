import React, { useState } from 'react';
import { Pannellum } from 'pannellum-react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Move } from 'lucide-react';

/**
 * TourViewer Component
 * Implements an interactive 360° panoramic viewer with room navigation
 * Uses Pannellum library for panoramic image rendering
 */

const TourViewer = ({ showTour }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [showInfo, setShowInfo] = useState(true);

  // Define room scenes with panoramic images
  const scenes = [
    {
      id: 0,
      name: 'Living Room',
      description: 'Spacious living area with modern design and natural lighting',
      panorama: 'https://pannellum.org/images/alma.jpg',
    },
    {
      id: 1,
      name: 'Kitchen',
      description: 'Contemporary kitchen with premium appliances and elegant finishes',
      panorama: 'https://pannellum.org/images/cerro-toco-0.jpg',
    },
    {
      id: 2,
      name: 'Bedroom',
      description: 'Master bedroom with walk-in closet and ensuite bathroom',
      panorama: 'https://pannellum.org/images/jfk.jpg',
    }
  ];

  // Handle viewer load
  const handleLoad = () => {
    setIsLoading(false);
    setTimeout(() => setShowInfo(false), 4000);
  };

  const changeScene = (sceneId) => {
    setIsLoading(true);
    setCurrentScene(sceneId);
  };

  const nextScene = () => {
    setIsLoading(true);
    setCurrentScene((prev) => (prev + 1) % scenes.length);
  };

  const prevScene = () => {
    setIsLoading(true);
    setCurrentScene((prev) => (prev - 1 + scenes.length) % scenes.length);
  };

  if (!showTour) return null;

  return (
    <section id="tour-section" className="relative min-h-screen bg-gray-900 py-16">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            360° Virtual Tour
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Navigate through the apartment using your mouse or touch. 
            Click the navigation buttons to move between rooms.
          </p>
        </motion.div>

        {/* Viewer Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] rounded-lg overflow-hidden shadow-2xl"
        >
          {/* 360 Viewer */}
          <Pannellum
            width="100%"
            height="100%"
            image={scenes[currentScene].panorama}
            pitch={0}
            yaw={0}
            hfov={110}
            autoLoad
            showZoomCtrl={false}
            showFullscreenCtrl={false}
            mouseZoom={true}
            onLoad={handleLoad}
            onError={() => setIsLoading(false)}
          />

          {/* Loading Overlay */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gray-900/90 flex items-center justify-center z-20"
              >
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4 mx-auto" />
                  <p className="text-white text-lg">Loading {scenes[currentScene].name}...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Info Overlay */}
          <AnimatePresence>
            {showInfo && !isLoading && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg z-10 flex items-center gap-3"
              >
                <Move className="w-5 h-5 text-gray-700" />
                <span className="text-gray-900 font-medium">
                  Drag to look around
                </span>
                <button 
                  onClick={() => setShowInfo(false)}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scene Info */}
          <div className="absolute bottom-6 left-6 right-6 md:left-8 md:right-8 z-10">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 md:p-6 shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-gray-900 mb-2">
                    {scenes[currentScene].name}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">
                    {scenes[currentScene].description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={prevScene}
                    className="p-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    title="Previous room"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextScene}
                    className="p-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    title="Next room"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Room Selection */}
          <div className="absolute top-6 right-6 z-10 flex flex-col gap-2">
            {scenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => changeScene(scene.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentScene === scene.id
                    ? 'bg-white text-gray-900 shadow-lg'
                    : 'bg-gray-900/70 text-white hover:bg-gray-900 backdrop-blur-sm'
                }`}
              >
                {scene.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Navigation Hints */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center items-center gap-8 mt-8 text-gray-400 text-sm"
        >
          <div className="flex items-center gap-2">
            <Move className="w-4 h-4" />
            <span>Drag to rotate</span>
          </div>
          <div className="flex items-center gap-2">
            <Maximize2 className="w-4 h-4" />
            <span>Scroll to zoom</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TourViewer;
