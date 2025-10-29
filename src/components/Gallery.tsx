import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const images = [
    { src: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Fresh Hmong Cuisine' },
    { src: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Traditional Spring Rolls' },
    { src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Flavorful Noodle Soup' },
    { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Grilled Specialties' },
    { src: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Authentic Ingredients' },
    { src: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Signature Dishes' },
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-900 overflow-hidden" ref={ref}>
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
            <span className="text-[#f3dc6a]">Gallery</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-[#f3dc6a]">A Taste of Tradition</h2>
          <motion.div 
            className="w-24 h-1 bg-[#f3dc6a] mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience the vibrant colors and rich textures of authentic Hmong cuisine
          </p>
        </motion.div>

        {/* Asymmetric Mosaic Gallery */}
        <div className="space-y-6">
          {/* First row - 1 large + 2 small */}
          <div className="flex flex-col md:flex-row gap-6">
            <motion.div
              className="md:w-2/3 relative group overflow-hidden rounded-3xl"
              initial={{ opacity: 0, x: -50, rotate: -2 }}
              animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02, rotate: 1 }}
              onHoverStart={() => setHoveredIndex(0)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <div className="aspect-[16/10] overflow-hidden border-2 border-gray-800 hover:border-[#f3dc6a] transition-all rounded-3xl">
                <motion.div
                  animate={{ scale: hoveredIndex === 0 ? 1.1 : 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <ImageWithFallback
                    src={images[0].src}
                    alt={images[0].alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === 0 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-[#f3dc6a] text-2xl">{images[0].alt}</p>
              </motion.div>
            </motion.div>

            <div className="md:w-1/3 flex flex-col gap-6">
              {[1, 2].map((index) => (
                <motion.div
                  key={index}
                  className="relative group overflow-hidden rounded-3xl flex-1"
                  initial={{ opacity: 0, x: 50, rotate: 2 }}
                  animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, rotate: -1 }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  <div className="aspect-square overflow-hidden border-2 border-gray-800 hover:border-[#f3dc6a] transition-all rounded-3xl">
                    <motion.div
                      animate={{ scale: hoveredIndex === index ? 1.1 : 1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <ImageWithFallback
                        src={images[index].src}
                        alt={images[index].alt}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[#f3dc6a] text-lg">{images[index].alt}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Second row - 2 small + 1 large */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3 flex flex-col gap-6">
              {[3, 4].map((index) => (
                <motion.div
                  key={index}
                  className="relative group overflow-hidden rounded-3xl flex-1"
                  initial={{ opacity: 0, x: -50, rotate: -2 }}
                  animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02, rotate: 1 }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  <div className="aspect-square overflow-hidden border-2 border-gray-800 hover:border-[#f3dc6a] transition-all rounded-3xl">
                    <motion.div
                      animate={{ scale: hoveredIndex === index ? 1.1 : 1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <ImageWithFallback
                        src={images[index].src}
                        alt={images[index].alt}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[#f3dc6a] text-lg">{images[index].alt}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="md:w-2/3 relative group overflow-hidden rounded-3xl"
              initial={{ opacity: 0, x: 50, rotate: 2 }}
              animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              whileHover={{ scale: 1.02, rotate: -1 }}
              onHoverStart={() => setHoveredIndex(5)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <div className="aspect-[16/10] overflow-hidden border-2 border-gray-800 hover:border-[#f3dc6a] transition-all rounded-3xl">
                <motion.div
                  animate={{ scale: hoveredIndex === 5 ? 1.1 : 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <ImageWithFallback
                    src={images[5].src}
                    alt={images[5].alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === 5 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-[#f3dc6a] text-2xl">{images[5].alt}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Social CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-gray-400 mb-4">Follow us on social media for updates and specials</p>
          <motion.button 
            className="bg-[#f3dc6a] text-black px-8 py-3 rounded-full transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(243, 220, 106, 0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            @HmongHouseMN
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
