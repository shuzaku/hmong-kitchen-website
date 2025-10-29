import { useRef } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion, useInView } from 'motion/react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      content: ['123 Main Street', 'Minneapolis, MN 55401']
    },
    {
      icon: Phone,
      title: 'Phone',
      content: ['(612) 555-HMONG']
    },
    {
      icon: Mail,
      title: 'Email',
      content: ['info@hmonghouse.com']
    },
    {
      icon: Clock,
      title: 'Hours',
      content: [
        'Tuesday - Thursday: 11am - 8pm',
        'Friday - Saturday: 11am - 9pm',
        'Sunday: 12pm - 7pm',
        'Monday: Closed'
      ]
    }
  ];

  return (
    <section id="contact" className="py-20 bg-black overflow-hidden" ref={ref}>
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
            <span className="text-[#f3dc6a]">Contact Us</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">Visit Us Today</h2>
          <motion.div 
            className="w-24 h-1 bg-[#f3dc6a] mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <p className="text-gray-400 max-w-2xl mx-auto">
            We'd love to welcome you to our restaurant and share our authentic Hmong flavors
          </p>
        </motion.div>

        {/* Asymmetric Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side - Contact Information (Stacked Cards) */}
          <div className="lg:w-1/2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl mb-6 text-[#f3dc6a]">Get In Touch</h3>
            </motion.div>

            {/* Contact cards in flowing arrangement */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-gray-900 rounded-2xl border border-[#f3dc6a]/30 group relative overflow-hidden"
                    initial={{ opacity: 0, x: -30, rotate: -2 }}
                    animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                    whileHover={{ 
                      scale: 1.02, 
                      borderColor: "rgba(243, 220, 106, 1)",
                      x: 10
                    }}
                  >
                    <motion.div 
                      className="w-12 h-12 bg-[#f3dc6a] rounded-xl flex items-center justify-center flex-shrink-0"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="text-black" size={24} />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-white mb-1">{item.title}</h4>
                      {item.content.map((line, i) => (
                        <p key={i} className="text-gray-400">{line}</p>
                      ))}
                    </div>

                    {/* Decorative element */}
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 bg-[#f3dc6a]/5 rounded-full blur-xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Special Notice */}
            <motion.div 
              className="bg-gradient-to-br from-[#f3dc6a] to-[#d4bd5a] text-black p-6 rounded-3xl relative overflow-hidden"
              initial={{ opacity: 0, y: 30, rotate: 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
              whileHover={{ scale: 1.02, rotate: -1 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <h4 className="text-xl mb-2 relative z-10">Special Events & Catering</h4>
              <p className="mb-4 relative z-10">
                We offer catering services for weddings, parties, and special events. Contact us to discuss your needs!
              </p>
              <motion.button 
                className="bg-black text-[#f3dc6a] px-6 py-2 rounded-full relative z-10"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 0, 0, 0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </div>

          {/* Right Side - Contact Form (Elevated) */}
          <motion.div 
            className="lg:w-1/2 bg-gray-900 p-8 rounded-3xl shadow-2xl border-2 border-[#f3dc6a]/30 relative overflow-hidden"
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            whileHover={{ borderColor: "rgba(243, 220, 106, 0.6)" }}
          >
            {/* Animated background glow */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-[#f3dc6a]/10 rounded-full blur-3xl"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <h3 className="text-2xl mb-6 text-[#f3dc6a] relative z-10">Send Us a Message</h3>
            <form className="space-y-4 relative z-10">
              {[
                { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                { id: 'phone', label: 'Phone', type: 'tel', placeholder: '(123) 456-7890' }
              ].map((field, index) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <label htmlFor={field.id} className="block text-gray-300 mb-2">
                    {field.label}
                  </label>
                  <motion.input
                    type={field.type}
                    id={field.id}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-gray-700 text-white focus:border-[#f3dc6a] focus:ring-2 focus:ring-[#f3dc6a]/30 outline-none transition-all"
                    placeholder={field.placeholder}
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 }}
              >
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Message
                </label>
                <motion.textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-gray-700 text-white focus:border-[#f3dc6a] focus:ring-2 focus:ring-[#f3dc6a]/30 outline-none transition-all resize-none"
                  placeholder="Tell us how we can help..."
                  whileFocus={{ scale: 1.01 }}
                />
              </motion.div>

              <motion.button
                type="submit"
                className="w-full bg-[#f3dc6a] text-black py-3 rounded-xl"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(243, 220, 106, 0.5)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
