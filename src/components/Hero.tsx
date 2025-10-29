import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden" id="home">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 right-10 w-64 h-64 bg-[#f3dc6a]/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-[#f3dc6a]/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Navigation */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm shadow-lg border-b border-[#f3dc6a]/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-12 h-12 bg-[#f3dc6a] rounded-lg flex items-center justify-center">
                <span className="text-black text-xl">ហ</span>
              </div>
              <div>
                <h1 className="text-[#f3dc6a]">Hmong House</h1>
                <p className="text-xs text-gray-400">Authentic Hmong Cuisine</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {['home', 'about', 'menu', 'banquet', 'gallery', 'contact'].map((item, index) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:text-[#f3dc6a] transition-colors capitalize"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {item === 'banquet' ? 'Banquet Hall' : item}
                </motion.button>
              ))}
              <motion.button 
                className="bg-[#f3dc6a] text-black px-6 py-2 rounded-full transition-colors"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(243, 220, 106, 0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                Order Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div 
              className="md:hidden py-4 space-y-3 border-t border-[#f3dc6a]/20"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              {['home', 'about', 'menu', 'banquet', 'gallery', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left py-2 text-gray-300 hover:text-[#f3dc6a] capitalize"
                >
                  {item === 'banquet' ? 'Banquet Hall' : item}
                </button>
              ))}
              <button className="bg-[#f3dc6a] text-black px-6 py-2 rounded-full hover:bg-[#f1d656] w-full">
                Order Now
              </button>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Content */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left Content */}
            <motion.div 
              className="lg:w-1/2 text-center lg:text-left space-y-8"
              style={{ opacity, scale }}
            >
              <motion.div 
                className="inline-block px-6 py-2 bg-[#f3dc6a]/20 border border-[#f3dc6a] rounded-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-[#f3dc6a]">Authentic Hmong Cuisine in Minnesota</span>
              </motion.div>
              
              <motion.h1 
                className="text-5xl md:text-6xl lg:text-7xl text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Welcome to
                <motion.span 
                  className="block text-[#f3dc6a]"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  Hmong House
                </motion.span>
              </motion.h1>

              <motion.p 
                className="text-xl text-gray-300 max-w-xl mx-auto lg:mx-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Experience the rich flavors and traditions of authentic Hmong cooking. From family recipes passed down through generations to modern interpretations of classic dishes.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <motion.button 
                  className="bg-[#f3dc6a] text-black px-8 py-4 rounded-full transition-all"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(243, 220, 106, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('menu')}
                >
                  View Menu
                </motion.button>
                <motion.button 
                  className="border-2 border-[#f3dc6a] text-[#f3dc6a] px-8 py-4 rounded-full transition-all"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(243, 220, 106, 0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('banquet')}
                >
                  Book Banquet Hall
                </motion.button>
              </motion.div>

              {/* Quick Info */}
              <motion.div 
                className="flex flex-wrap gap-6 justify-center lg:justify-start pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                {[
                  { label: "Open Daily", sub: "Except Monday" },
                  { label: "Fresh Ingredients", sub: "Made to Order" },
                  { label: "Catering Available", sub: "All Events" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="text-center lg:text-left relative"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-[#f3dc6a]">{item.label}</p>
                    <p className="text-gray-400 text-sm">{item.sub}</p>
                    {index < 2 && <div className="hidden lg:block w-px h-full bg-[#f3dc6a]/30 absolute -right-3 top-0"></div>}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Image */}
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              {/* Decorative Elements */}
              <motion.div 
                className="absolute -top-8 -left-8 w-32 h-32 border-4 border-[#f3dc6a] rounded-full opacity-50"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute -bottom-8 -right-8 w-40 h-40 border-4 border-[#f3dc6a] rounded-lg opacity-30"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              
              <motion.div 
                className="relative z-10"
                whileHover={{ scale: 1.02, rotate: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1559181567-c3190ca9959b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZvb2QlMjBkaXNoZXN8ZW58MXx8fHwxNzYxNjEyMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hmong Cuisine"
                  className="rounded-2xl shadow-2xl w-full h-auto border-4 border-[#f3dc6a]/50"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
