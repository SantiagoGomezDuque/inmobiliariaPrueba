import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

/**
 * Gallery Component
 * Displays a horizontal scrollable gallery of apartment images
 * Features hover effects and smooth scrolling
 */

const Gallery = () => {
  const scrollRef = useRef(null);

  // Gallery images with descriptions
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      title: 'Living Room',
      aspect: 'Modern and spacious'
    },
    {
      url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
      title: 'Kitchen',
      aspect: 'Fully equipped'
    },
    {
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      title: 'Master Bedroom',
      aspect: 'Elegant retreat'
    },
    {
      url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      title: 'Bathroom',
      aspect: 'Premium finishes'
    },
    {
      url: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80',
      title: 'Balcony',
      aspect: 'Panoramic views'
    },
    {
      url: 'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&q=80',
      title: 'Dining Area',
      aspect: 'Perfect for entertaining'
    }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      const newScrollPosition = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gallery
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore stunning visuals of your future home
          </p>
        </motion.div>

        {/* Gallery Container */}
        <div className="relative">
          {/* Scroll Buttons */}
          <div className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 -translate-x-6">
            <button
              onClick={() => scroll('left')}
              className="p-3 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-300 border border-gray-200"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 text-gray-900" />
            </button>
          </div>
          <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 translate-x-6">
            <button
              onClick={() => scroll('right')}
              className="p-3 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors duration-300 border border-gray-200"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 text-gray-900" />
            </button>
          </div>

          {/* Scrollable Gallery */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex-shrink-0 w-[280px] md:w-[380px] h-[400px] md:h-[500px] snap-start"
              >
                {/* Image Container */}
                <div className="relative w-full h-full overflow-hidden rounded-lg shadow-md">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Image Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl md:text-2xl font-serif font-bold mb-2">
                      {image.title}
                    </h3>
                    <p className="text-gray-200 text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {image.aspect}
                    </p>
                  </div>

                  {/* Hover Icon */}
                  <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Hint - Mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="md:hidden text-center mt-6 text-gray-500 text-sm"
        >
          Swipe to see more
        </motion.div>
      </div>

      {/* Hide scrollbar but keep functionality */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Gallery;
