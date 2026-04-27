'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder, TechStart India',
    content:
      'Naya Prayog transformed our digital presence within 3 months. Our revenue increased by 250% thanks to their strategic approach.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Director, Global Retail Co.',
    content:
      'The AI solutions they implemented saved us thousands in operational costs. Their team is exceptional and truly cares about results.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'CEO, Innovation Labs',
    content:
      'Best investment we made for our business. The SEO strategy alone brought 400+ qualified leads in the first quarter.',
    rating: 5,
  },
  {
    name: 'Neha Gupta',
    role: 'Business Owner, E-commerce Plus',
    content:
      'Professional, creative, and results-driven. Naya Prayog exceeded all our expectations. Highly recommended!',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
      />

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
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Success stories from businesses that trusted us with their digital transformation.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative group"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />

              {/* Card */}
              <div className="relative p-8 rounded-2xl border border-gray-700/50 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Author */}
                <div>
                  <p className="text-white font-semibold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-cyan-400 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Badges */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-16 flex justify-center"
        >
          <div className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/50 text-white font-semibold">
            ⭐ 4.9/5 Average Rating • 500+ Happy Clients
          </div>
        </motion.div>
      </div>
    </section>
  );
}
