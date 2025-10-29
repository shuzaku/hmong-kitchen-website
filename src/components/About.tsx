import { useRef } from 'react';
import { Heart, Users, Award } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-gray-900 overflow-hidden" ref={ref}>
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
            <span className="text-[#f3dc6a]">Our Story</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">About Hmong House</h2>
          <motion.div 
            className="w-24 h-1 bg-[#f3dc6a] mx-auto"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
        </motion.div>

        {/* Main Content - Asymmetric Layout */}
        <div className="flex flex-col md:flex-row gap-8 items-center mb-16 relative">
          <motion.div 
            className="md:w-1/2 relative"
            initial={{ opacity: 0, x: -50, rotate: -5 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="absolute -inset-4 bg-[#f3dc6a]/20 rounded-2xl border border-[#f3dc6a]/30"
              animate={{ rotate: [3, -3, 3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1746003668321-d400319650ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjE2MTIyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Restaurant Interior"
                className="relative rounded-2xl shadow-2xl w-full h-96 object-cover border border-[#f3dc6a]/50"
              />
            </motion.div>
          </motion.div>

          <motion.div 
            className="md:w-1/2 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h3 
              className="text-3xl text-[#f3dc6a]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Bringing Hmong Flavors to Minnesota
            </motion.h3>
            {[
              "Hmong House is dedicated to sharing the authentic flavors of Hmong cuisine with the Minnesota community. We're more than just a restaurant—we're a place where culture, tradition, and delicious food come together to create memorable experiences.",
              "Our menu showcases traditional Hmong dishes made with care using fresh ingredients and time-honored recipes. From savory egg rolls and flavorful sausages to comforting noodle soups and grilled meats, every dish tells a story of our heritage and culinary traditions.",
              "Whether you're from the Hmong community looking for a taste of home or discovering these flavors for the first time, we invite you to experience the warmth and hospitality that defines Hmong culture through our food."
            ].map((text, index) => (
              <motion.p 
                key={index}
                className="text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {text}
              </motion.p>
            ))}
          </motion.div>
        </div>

        {/* Values - Staggered Bento Layout */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left large card */}
          <motion.div 
            className="md:w-1/2 text-center p-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-lg border border-[#f3dc6a]/30 relative overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.02, borderColor: "rgba(243, 220, 106, 1)" }}
          >
            <motion.div 
              className="absolute top-0 right-0 w-32 h-32 bg-[#f3dc6a]/10 rounded-full blur-2xl"
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div 
              className="w-20 h-20 bg-[#f3dc6a] rounded-full flex items-center justify-center mx-auto mb-4"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Heart className="text-black" size={40} />
            </motion.div>
            <h4 className="text-2xl mb-3 text-[#f3dc6a]">Made with Love</h4>
            <p className="text-gray-400">
              Every dish is prepared with care and passion, honoring the traditions of our ancestors
            </p>
          </motion.div>

          {/* Right stacked cards */}
          <div className="md:w-1/2 flex flex-col gap-6">
            <motion.div 
              className="text-center p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-lg border border-[#f3dc6a]/30 relative overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.02, borderColor: "rgba(243, 220, 106, 1)" }}
            >
              <motion.div 
                className="w-16 h-16 bg-[#f3dc6a] rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Users className="text-black" size={32} />
              </motion.div>
              <h4 className="text-xl mb-3 text-[#f3dc6a]">Community Focused</h4>
              <p className="text-gray-400">
                We bring people together, celebrating culture and creating lasting memories
              </p>
            </motion.div>

            <motion.div 
              className="text-center p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-lg border border-[#f3dc6a]/30 relative overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.02, borderColor: "rgba(243, 220, 106, 1)" }}
            >
              <motion.div 
                className="w-16 h-16 bg-[#f3dc6a] rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Award className="text-black" size={32} />
              </motion.div>
              <h4 className="text-xl mb-3 text-[#f3dc6a]">Authentic Recipes</h4>
              <p className="text-gray-400">
                Traditional methods and ingredients ensure the most genuine flavors
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
