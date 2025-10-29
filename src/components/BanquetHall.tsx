import { useRef } from 'react';
import { Users, Calendar, Utensils, Music, Camera, Sparkles } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BanquetHall() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Users, title: 'Spacious Capacity', description: 'Accommodate up to 200 guests in our elegant banquet hall' },
    { icon: Utensils, title: 'Full Catering', description: 'Authentic Hmong cuisine prepared fresh for your event' },
    { icon: Music, title: 'Sound System', description: 'Professional audio equipment for music and speeches' },
    { icon: Sparkles, title: 'Custom Decor', description: 'Flexible space to match your event theme and style' },
    { icon: Calendar, title: 'Flexible Booking', description: 'Available for full day or half day events' },
    { icon: Camera, title: 'Photo Ready', description: 'Beautiful backdrop for your special moments' },
  ];

  const eventTypes = [
    'Weddings & Receptions',
    'Birthday Celebrations',
    'Graduation Parties',
    'Corporate Events',
    'Cultural Celebrations',
    'Family Reunions',
  ];

  return (
    <section id="banquet" className="py-20 bg-black overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-block px-6 py-2 bg-[#f3dc6a]/20 border border-[#f3dc6a] rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-[#f3dc6a]">Event Space</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">Banquet Hall</h2>
          <motion.div 
            className="w-24 h-1 bg-[#f3dc6a] mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Host your special occasions in our beautiful banquet hall, where tradition meets celebration
          </p>
        </motion.div>

        {/* Hero Image - Tilted with floating badge */}
        <motion.div 
          className="mb-16 relative"
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="absolute -inset-4 bg-[#f3dc6a]/10 rounded-3xl border border-[#f3dc6a]/30"
            animate={{ rotate: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1519167758481-83f29da8c0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5xdWV0JTIwaGFsbCUyMGV2ZW50fGVufDF8fHx8MTc2MTYxMjI1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Banquet Hall"
              className="relative rounded-3xl w-full h-96 object-cover border-2 border-[#f3dc6a]/50"
            />
          </motion.div>
          <motion.div 
            className="absolute -top-6 -right-6 bg-gradient-to-br from-[#f3dc6a] to-[#d4bd5a] text-black px-8 py-4 rounded-2xl shadow-2xl"
            initial={{ opacity: 0, y: -20, rotate: 10 }}
            animate={isInView ? { opacity: 1, y: 0, rotate: 5 } : {}}
            transition={{ delay: 0.5, type: "spring" }}
            whileHover={{ rotate: 0, scale: 1.05 }}
          >
            <p>Capacity: Up to 200 Guests</p>
          </motion.div>
        </motion.div>

        {/* Features - Circular Orbit Layout */}
        <div className="mb-16">
          <motion.h3 
            className="text-3xl text-[#f3dc6a] text-center mb-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            Hall Features & Amenities
          </motion.h3>
          
          {/* Flowing card arrangement */}
          <div className="flex flex-wrap gap-6 justify-center">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const delays = [0, 0.1, 0.2, 0.15, 0.25, 0.3];
              
              return (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-3xl border border-[#f3dc6a]/30 group relative overflow-hidden w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  initial={{ opacity: 0, y: 50, rotate: -5 }}
                  animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                  transition={{ delay: 0.7 + delays[index], duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.05, 
                    borderColor: "rgba(243, 220, 106, 1)",
                    rotate: 2
                  }}
                >
                  <motion.div
                    className="absolute top-0 right-0 w-24 h-24 bg-[#f3dc6a]/10 rounded-full blur-2xl"
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  />
                  
                  <motion.div 
                    className="w-14 h-14 bg-[#f3dc6a] rounded-2xl flex items-center justify-center mb-4 relative z-10"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-black" size={28} />
                  </motion.div>
                  <h4 className="text-xl text-white mb-2 relative z-10">{feature.title}</h4>
                  <p className="text-gray-400 relative z-10">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Event Types - Floating Pills */}
        <div className="mb-16">
          <motion.h3 
            className="text-3xl text-[#f3dc6a] text-center mb-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
          >
            Perfect For All Occasions
          </motion.h3>
          <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
            {eventTypes.map((type, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#f3dc6a] to-[#d4bd5a] text-black px-6 py-3 rounded-full shadow-lg"
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ 
                  delay: 1.2 + index * 0.1,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5,
                  boxShadow: "0 0 30px rgba(243, 220, 106, 0.5)"
                }}
              >
                <p>{type}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action - Elevated Card */}
        <motion.div 
          className="bg-gray-900 border-2 border-[#f3dc6a] p-8 md:p-12 rounded-3xl text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Animated background pattern */}
          <motion.div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20px 20px, #f3dc6a 2px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
            animate={{ backgroundPosition: ['0px 0px', '40px 40px'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          
          <motion.h3 
            className="text-3xl text-white mb-4 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.7 }}
          >
            Ready to Book Your Event?
          </motion.h3>
          <motion.p 
            className="text-gray-400 mb-6 max-w-2xl mx-auto relative z-10"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.8 }}
          >
            Contact us today to schedule a tour of our banquet hall and discuss your event details. 
            We'll work with you to create a memorable celebration with authentic Hmong hospitality and cuisine.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.9 }}
          >
            <motion.button 
              className="bg-[#f3dc6a] text-black px-8 py-4 rounded-full"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(243, 220, 106, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Tour
            </motion.button>
            <motion.button 
              className="bg-transparent border-2 border-[#f3dc6a] text-[#f3dc6a] px-8 py-4 rounded-full"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(243, 220, 106, 0.1)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Request Quote
            </motion.button>
          </motion.div>
          <motion.div 
            className="mt-6 text-gray-400 relative z-10"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 2 }}
          >
            <p>Call us at <motion.span 
              className="text-[#f3dc6a]"
              whileHover={{ scale: 1.1 }}
            >(612) 555-HMONG</motion.span> for immediate assistance</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
