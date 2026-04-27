'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses',
    price: '₹29,999',
    period: 'per month',
    features: [
      'Basic SEO Optimization',
      'Social Media Management',
      '2 Campaigns/Month',
      'Monthly Reports',
      'Email Support',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    description: 'Ideal for growing companies',
    price: '₹79,999',
    period: 'per month',
    features: [
      'Advanced SEO & SEM',
      'Comprehensive Social Media Strategy',
      'Unlimited Campaigns',
      'Weekly Analytics Reports',
      'Priority Support',
      'AI-Powered Recommendations',
      'Content Creation (10 pieces/month)',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large-scale operations',
    price: 'Custom',
    period: 'tailored pricing',
    features: [
      'Full Digital Transformation',
      'Dedicated Account Manager',
      'Custom AI Solutions',
      'Real-time Analytics Dashboard',
      '24/7 Premium Support',
      'Unlimited Services',
      'Strategic Consulting',
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{
          y: [0, 100, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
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
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your business needs. All plans include free consultation.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative group rounded-2xl border transition-all duration-300 ${
                plan.highlighted
                  ? 'border-cyan-500/50 lg:scale-105'
                  : 'border-gray-700/50 hover:border-cyan-500/30'
              }`}
            >
              {/* Glow Effect */}
              {plan.highlighted && (
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />
              )}

              {/* Card Content */}
              <div className={`relative p-8 rounded-2xl backdrop-blur-sm h-full flex flex-col ${
                plan.highlighted
                  ? 'bg-slate-900/60 border-cyan-500/50'
                  : 'bg-slate-900/40 border-gray-700/50'
              }`}>
                {/* Highlight Badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-xs font-bold">
                    MOST POPULAR
                  </div>
                )}

                {/* Plan Name */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-cyan-400">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 ml-2">{plan.period}</span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 mb-8 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:shadow-lg hover:shadow-cyan-500/50'
                      : 'border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10'
                  }`}
                >
                  Get Started
                </button>

                {/* Features List */}
                <div className="space-y-3 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: featureIndex * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0 mt-1">
                        <Check className="w-5 h-5 text-cyan-400" />
                      </div>
                      <span className="text-gray-300 text-sm">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
