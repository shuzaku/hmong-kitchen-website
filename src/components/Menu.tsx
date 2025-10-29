import { useRef } from 'react';
import { Utensils } from 'lucide-react';
import { motion, useInView } from 'motion/react';

export function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const menuData = [
    {
      name: 'Appetizers & Snacks',
      items: [
        { name: 'Hmong Egg Rolls', description: 'Crispy rolls filled with seasoned pork and vegetables', price: '$8.99', spicy: false },
        { name: 'Hmong Sausage', description: 'Traditional pork sausage with herbs and spices', price: '$9.99', spicy: true },
        { name: 'Fresh Spring Rolls', description: 'Rice paper rolls with herbs, vegetables, and protein', price: '$7.99', spicy: false },
        { name: 'Crispy Chicken Wings', description: 'Marinated wings with fish sauce glaze', price: '$10.99', spicy: true },
      ]
    },
    {
      name: 'Main Dishes',
      items: [
        { name: 'Pho (Noodle Soup)', description: 'Aromatic beef or chicken broth with rice noodles', price: '$12.99', spicy: false },
        { name: 'Larb (Minced Meat Salad)', description: 'Traditional Hmong dish with fresh herbs and lime', price: '$13.99', spicy: true },
        { name: 'Grilled Chicken', description: 'Marinated and grilled to perfection, served with sticky rice', price: '$14.99', spicy: false },
        { name: 'Papaya Salad', description: 'Fresh green papaya with tomatoes, lime, and chili', price: '$11.99', spicy: true },
      ]
    },
    {
      name: 'Rice & Noodles',
      items: [
        { name: 'Fried Rice', description: 'Wok-fried rice with egg, vegetables, and choice of protein', price: '$11.99', spicy: false },
        { name: 'Pad Thai', description: 'Stir-fried rice noodles with tamarind sauce', price: '$12.99', spicy: false },
        { name: 'Lo Mein', description: 'Soft noodles tossed with vegetables and sauce', price: '$11.99', spicy: false },
        { name: 'Sticky Rice', description: 'Traditional glutinous rice, perfect with any dish', price: '$3.99', spicy: false },
      ]
    }
  ];

  return (
    <section id="menu" className="py-20 bg-black overflow-hidden" ref={ref}>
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
            <span className="text-[#f3dc6a]">Our Menu</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">Traditional Hmong Dishes</h2>
          <motion.div 
            className="w-24 h-1 bg-[#f3dc6a] mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our authentic menu featuring time-honored recipes and bold, fresh flavors
          </p>
        </motion.div>

        {/* Menu Categories - Organic Flow Layout */}
        <div className="space-y-20">
          {menuData.map((category, categoryIndex) => (
            <motion.div 
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
            >
              <motion.div 
                className="flex items-center gap-3 mb-12"
                whileHover={{ x: 10 }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: categoryIndex }}
                >
                  <Utensils className="text-[#f3dc6a]" size={28} />
                </motion.div>
                <h3 className="text-3xl text-white">{category.name}</h3>
                <motion.div 
                  className="flex-1 h-px bg-gradient-to-r from-[#f3dc6a] to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ delay: categoryIndex * 0.2 + 0.3, duration: 0.8 }}
                  style={{ transformOrigin: "left" }}
                />
              </motion.div>

              {/* Masonry-style layout */}
              <div className="flex flex-wrap gap-6">
                {category.items.map((item, itemIndex) => {
                  // Alternate sizes for visual interest
                  const isWide = itemIndex % 3 === 0;
                  
                  return (
                    <motion.div
                      key={itemIndex}
                      className={`bg-gray-900 p-6 rounded-2xl shadow-lg border border-[#f3dc6a]/30 group relative overflow-hidden ${
                        isWide ? 'w-full md:w-[calc(66%-12px)]' : 'w-full md:w-[calc(34%-12px)]'
                      }`}
                      initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                      animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                      transition={{ delay: categoryIndex * 0.2 + itemIndex * 0.1, duration: 0.5 }}
                      whileHover={{ 
                        scale: 1.03, 
                        borderColor: "rgba(243, 220, 106, 1)",
                        boxShadow: "0 0 30px rgba(243, 220, 106, 0.3)"
                      }}
                    >
                      {/* Animated background gradient */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-[#f3dc6a]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />
                      
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-2">
                          <motion.h4 
                            className="text-xl text-white group-hover:text-[#f3dc6a] transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            {item.name}
                          </motion.h4>
                          <motion.span 
                            className="text-xl text-[#f3dc6a] ml-4"
                            whileHover={{ scale: 1.2 }}
                          >
                            {item.price}
                          </motion.span>
                        </div>
                        <p className="text-gray-400 mb-2">{item.description}</p>
                        {item.spicy && (
                          <motion.span 
                            className="inline-block px-3 py-1 bg-[#f3dc6a]/20 border border-[#f3dc6a] text-[#f3dc6a] rounded-full text-sm"
                            initial={{ opacity: 0, x: -10 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: categoryIndex * 0.2 + itemIndex * 0.1 + 0.3 }}
                            whileHover={{ scale: 1.1 }}
                          >
                            🌶️ Spicy
                          </motion.span>
                        )}
                      </div>

                      {/* Decorative corner accent */}
                      <motion.div
                        className="absolute top-0 right-0 w-20 h-20 bg-[#f3dc6a]/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div 
            className="inline-block bg-[#f3dc6a]/10 border-2 border-[#f3dc6a] p-8 rounded-3xl relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#f3dc6a]/20 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <p className="text-gray-300 mb-4 relative z-10">
              All dishes are made fresh to order with authentic ingredients
            </p>
            <motion.button 
              className="bg-[#f3dc6a] text-black px-8 py-3 rounded-full transition-colors relative z-10"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(243, 220, 106, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Download Full Menu
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
