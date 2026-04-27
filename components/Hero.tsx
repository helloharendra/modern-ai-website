'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden bg-slate-950">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-32 right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-20">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 text-sm font-semibold">
              🚀 AI-Powered Digital Solutions
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
          >
            <span className="text-white">Transform Your</span>
            <br />
            <span className="gradient-text">Digital Presence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-400 max-w-xl leading-relaxed"
          >
            Naya Prayog Technology delivers cutting-edge digital marketing, AI solutions, and web development services that propel your business to unprecedented growth and innovation.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
              Start Free Consultation
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 rounded-lg border border-cyan-500/50 text-cyan-400 font-semibold text-lg flex items-center justify-center gap-2 hover:bg-cyan-500/10 transition-all duration-300">
              <Play size={20} />
              Watch Demo
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-700/50"
          >
            {[
              { label: '500+', desc: 'Projects' },
              { label: '50+', desc: 'Team Members' },
              { label: '10Y+', desc: 'Experience' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-cyan-400">{stat.label}</p>
                <p className="text-gray-500 text-sm">{stat.desc}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Content - Hero Image with Professional Presenter */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-96 lg:h-full flex items-center justify-center"
        >
          {/* Animated Background Circle */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-3xl border border-purple-500/30 blur-sm"
          />

          {/* Inner Glow Circle */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-600/30 to-cyan-500/20 blur-2xl"
          />

          {/* Professional Image Placeholder */}
          <div className="relative z-10 w-72 h-96 rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
                <span className="text-4xl">👨‍💼</span>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">Expert AI Consultant</p>
                <p className="text-cyan-400 text-sm">Speaking About Product Innovation</p>
              </div>
              <div className="pt-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 text-xs font-semibold"
                >
                  🎬 Interactive Demo
                </motion.div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-8 right-0 px-4 py-3 rounded-lg glass-effect text-sm font-semibold text-cyan-400"
          >
            ✨ AI-Powered Solution
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute -bottom-8 left-0 px-4 py-3 rounded-lg glass-effect text-sm font-semibold text-purple-400"
          >
            🚀 Next-Gen Technology
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
