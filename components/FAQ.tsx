'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it take to see results?',
    answer:
      'Most clients start seeing measurable results within 4-6 weeks. However, comprehensive results typically develop over 3-6 months as SEO, branding, and marketing strategies compound their effects.',
  },
  {
    question: 'Do you offer free consultations?',
    answer:
      'Yes! We provide a completely free 30-minute consultation to understand your business goals and create a customized strategy tailored to your needs.',
  },
  {
    question: 'What industries do you serve?',
    answer:
      'We serve a diverse range of industries including e-commerce, technology, healthcare, finance, retail, education, and more. Our 10+ years of experience spans across multiple sectors.',
  },
  {
    question: 'Can you work with existing campaigns?',
    answer:
      'Absolutely. We can audit and optimize your existing campaigns, improve their performance, and integrate them with our comprehensive strategy for maximum impact.',
  },
  {
    question: 'What is your reporting frequency?',
    answer:
      'Depending on your plan, we provide weekly, bi-weekly, or monthly detailed analytics reports. Our Professional and Enterprise plans include real-time dashboard access.',
  },
  {
    question: 'Do you offer contract commitments?',
    answer:
      'We offer flexible plans starting from monthly subscriptions. Most clients see such great results they choose to continue with us long-term.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Elements */}
      <motion.div
        animate={{
          x: [0, 100, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-400">
            Find answers to common questions about our services and process.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                className="w-full group"
              >
                <div className="relative p-6 rounded-lg border border-gray-700/50 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 text-left">
                  {/* Glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 rounded-lg transition-all duration-300" />

                  {/* Content */}
                  <div className="relative flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{
                        rotate: openIndex === index ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-5 h-5 text-cyan-400" />
                    </motion.div>
                  </div>

                  {/* Answer */}
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="mt-4 text-gray-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">
            Didn&apos;t find your answer?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
          >
            Contact Our Team
          </a>
        </motion.div>
      </div>
    </section>
  );
}
