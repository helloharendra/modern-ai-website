'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  Search,
  Share2,
  Palette,
  Zap,
  Globe,
} from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'Data-driven campaigns that maximize ROI and drive measurable business results through advanced analytics.',
    color: 'from-purple-600 to-purple-500',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Strategic SEO services that boost your visibility and rank higher on search engines with proven methodologies.',
    color: 'from-cyan-600 to-cyan-500',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Engaging content strategies that build brand awareness and foster meaningful connections with your audience.',
    color: 'from-blue-600 to-blue-500',
  },
  {
    icon: Palette,
    title: 'Branding & Design',
    description: 'Creative brand identity and design solutions that make your business stand out in a competitive market.',
    color: 'from-pink-600 to-pink-500',
  },
  {
    icon: Zap,
    title: 'AI Solutions',
    description: 'Next-generation AI-powered tools and automation that streamline operations and unlock new opportunities.',
    color: 'from-yellow-600 to-yellow-500',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, responsive websites and applications built with cutting-edge technology and best practices.',
    color: 'from-indigo-600 to-indigo-500',
  },
];

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [-100, 100, -100],
            y: [0, 100, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-0 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our Premium Services
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive digital solutions designed to transform your business and drive exponential growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300" />

                {/* Card */}
                <div className="relative p-8 rounded-2xl border border-gray-700/50 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
                  {/* Icon Container */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-6 pt-6 border-t border-gray-700/30">
                    <a
                      href="#"
                      className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
