import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Ruler, 
  BedDouble, 
  Bath, 
  ParkingCircle,
  Sofa,
  Trees,
  Shield,
  Wind,
  Sun,
  Wifi,
  Dumbbell
} from 'lucide-react';

/**
 * Features Component
 * Displays apartment specifications and key selling points
 * Uses a clean grid layout with icon-based cards
 */

const Features = () => {
  // Main apartment specifications
  const specs = [
    {
      icon: Ruler,
      label: 'Total Area',
      value: '145 m²',
      color: 'text-blue-600'
    },
    {
      icon: BedDouble,
      label: 'Bedrooms',
      value: '3',
      color: 'text-purple-600'
    },
    {
      icon: Bath,
      label: 'Bathrooms',
      value: '2',
      color: 'text-teal-600'
    },
    {
      icon: ParkingCircle,
      label: 'Parking',
      value: '2 Spaces',
      color: 'text-orange-600'
    }
  ];

  // Key amenities and features
  const amenities = [
    {
      icon: Sofa,
      title: 'Fully Furnished',
      description: 'Premium furniture and modern appliances included'
    },
    {
      icon: Trees,
      title: 'Garden View',
      description: 'Panoramic views of landscaped gardens'
    },
    {
      icon: Shield,
      title: '24/7 Security',
      description: 'Advanced security system and concierge service'
    },
    {
      icon: Wind,
      title: 'Climate Control',
      description: 'Central air conditioning and heating system'
    },
    {
      icon: Sun,
      title: 'Natural Light',
      description: 'Floor-to-ceiling windows throughout'
    },
    {
      icon: Wifi,
      title: 'Smart Home',
      description: 'Integrated home automation system'
    },
    {
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'State-of-the-art gym and wellness facilities'
    },
    {
      icon: Home,
      title: 'Premium Location',
      description: 'Prime location in the heart of the city'
    }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Apartment Details
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A perfect blend of luxury, comfort, and modern living
          </p>
        </motion.div>

        {/* Main Specifications */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100"
            >
              <div className={`${spec.color} mb-4`}>
                <spec.icon className="w-10 h-10 md:w-12 md:h-12" strokeWidth={1.5} />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {spec.value}
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium">
                {spec.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + (index * 0.05) }}
              className="group bg-white rounded-lg p-6 hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-gray-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-gray-100 rounded-lg group-hover:bg-gray-900 transition-colors duration-300">
                  <amenity.icon className="w-6 h-6 text-gray-900 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                    {amenity.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg p-8 md:p-12 text-center"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
            Move-In Ready
          </h3>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            This luxury apartment is ready for immediate occupancy. 
            Includes premium finishes, modern appliances, and access to world-class amenities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
