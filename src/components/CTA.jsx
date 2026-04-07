import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, Phone, Mail } from 'lucide-react';

/**
 * CTA (Call to Action) Component
 * Encourages user engagement with prominent CTAs
 * Includes contact options and scheduling
 */

const CTA = () => {
  const contactMethods = [
    {
      icon: Phone,
      label: 'Call Us',
      value: '+1 (555) 123-4567',
      action: 'tel:+15551234567'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat Now',
      action: 'https://wa.me/15551234567'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@luxuryapartments.com',
      action: 'mailto:info@luxuryapartments.com'
    }
  ];

  return (
    <section id="contact" className="relative section-padding bg-gray-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Main CTA Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Make This<br />Your Home?
            </h2>
            <p className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed">
              Schedule a private viewing or speak with our real estate advisors 
              to learn more about this exceptional property.
            </p>
          </motion.div>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <a
              href="#schedule"
              className="group bg-white text-gray-900 px-8 py-4 rounded-none font-semibold text-lg inline-flex items-center gap-3 hover:bg-gray-100 transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
            >
              <Calendar className="w-5 h-5" />
              Schedule a Visit
            </a>
            <a
              href="#contact"
              className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-none font-semibold text-lg inline-flex items-center gap-3 hover:bg-white hover:text-gray-900 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5" />
              Contact Advisor
            </a>
          </motion.div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.action}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-4 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors duration-300">
                  <method.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">{method.label}</div>
                  <div className="text-white font-medium">{method.value}</div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 pt-12 border-t border-white/10"
        >
          <p className="text-gray-400 text-sm md:text-base">
            Available for viewing Monday - Sunday, 9:00 AM - 6:00 PM
          </p>
          <p className="text-gray-500 text-xs md:text-sm mt-2">
            Our team typically responds within 2 hours during business hours
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/10"
        >
          {[
            { number: '500+', label: 'Happy Residents' },
            { number: '15+', label: 'Years Experience' },
            { number: '98%', label: 'Satisfaction Rate' },
            { number: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
