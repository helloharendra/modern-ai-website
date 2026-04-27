'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  {
    title: 'Expert Team',
    description: 'Our team of seasoned professionals brings years of industry expertise and proven success across diverse sectors.',
  },
  {
    title: 'AI-Powered Solutions',
    description: 'Leverage cutting-edge artificial intelligence to automate processes and unlock unprecedented business potential.',
  },
  {
    title: 'Proven Results',
    description: 'We deliver measurable outcomes with a track record of helping 500+ businesses achieve their digital goals.',
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock dedicated support ensuring your campaigns run smoothly without any interruptions.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{
          y: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Why Choose <span className="gradient-text">Naya Prayog</span>?
              </h2>
              <p className="text-lg text-gray-400">
                We combine innovation, expertise, and dedication to deliver exceptional results that exceed expectations.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-cyan-500/20">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 mt-1">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96"
          >
            {/* Animated Cards Stack */}
            {[
              { delay: 0, offset: 0, label: 'Strategy' },
              { delay: 0.2, offset: 20, label: 'Execution' },
              { delay: 0.4, offset: 40, label: 'Results' },
            ].map((item, index) => (
              <motion.div
                key={index}
                animate={{
                  y: [item.offset, item.offset - 20, item.offset],
                }}
                transition={{
                  duration: 3,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-full p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-sm"
                style={{
                  transform: `translateY(${item.offset}px) translateX(${index * 20}px) scale(${1 - index * 0.05})`,
                }}
              >
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {index + 1}
                  </div>
                  <p className="text-white font-semibold">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
