'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Volume2 } from 'lucide-react';
import { useState, useEffect } from 'react';

// Typewriter Effect Component
function TypewriterText() {
  const fullText = "Transform your business with AI-powered solutions and cutting-edge digital strategies.";
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (displayedText.length < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      }, 50);
      return () => clearTimeout(timer);
    } else {
      setIsComplete(true);
    }
  }, [displayedText, fullText]);

  return (
    <span>
      {displayedText}
      {!isComplete && <span className="animate-pulse">|</span>}
    </span>
  );
}

// Speaking Character Component with Video Background
function SpeakingCharacter() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-b from-slate-800 to-slate-900">
      {/* Video Background with Animated Overlay */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source
          src="https://videos.pexels.com/video-files/3209827/3209827-hd_1280_720_25fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-800/50" />

      {/* Speaking Character Animation */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-6 space-y-4">
        {/* Animated Head with Speaking Effect */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
          className="relative"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 0.4, repeat: Infinity, repeatType: 'reverse' }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-cyan-400 flex items-center justify-center text-6xl shadow-2xl shadow-purple-500/50"
          >
            🤖
          </motion.div>

          {/* Sound Wave Animation */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="absolute -right-4 top-1/2 transform -translate-y-1/2"
          >
            <Volume2 size={24} className="text-cyan-400" />
          </motion.div>
        </motion.div>

        {/* Speaking Indicator Bars */}
        <div className="flex items-end gap-1">
          {[1, 2, 3, 4, 5].map((bar) => (
            <motion.div
              key={bar}
              animate={{ height: ['20px', '40px', '30px', '45px', '25px'] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: bar * 0.1 }}
              className="w-1.5 bg-gradient-to-t from-purple-500 to-cyan-400 rounded-full"
            />
          ))}
        </div>

        {/* Character Info */}
        <div className="text-center space-y-2">
          <p className="text-white font-bold text-lg">AI Expert Speaking</p>
          <p className="text-cyan-300 text-sm flex items-center justify-center gap-1">
            <motion.span
              animate={{ opacity: [0.5, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
            Live Demo
          </p>
        </div>

        {/* Dynamic Message Box */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 px-6 py-3 rounded-lg bg-white/10 backdrop-blur-md border border-cyan-500/30 max-w-xs"
        >
          <p className="text-cyan-300 text-center text-sm">
            "Unlock the power of AI to revolutionize your business growth today!"
          </p>
        </motion.div>

        {/* Play Button Overlay */}
        {!isPlaying && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-3xl hover:bg-black/40 transition-colors"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 flex items-center justify-center shadow-2xl"
            >
              <Play size={32} className="text-white fill-white" />
            </motion.div>
          </motion.button>
        )}
      </div>
    </div>
  );
}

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
            className="text-lg text-gray-400 max-w-xl leading-relaxed min-h-24"
          >
            <TypewriterText />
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

        {/* Right Content - Speaking Character with Video */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-96 lg:h-full flex items-center justify-center"
        >
          {/* Animated Glow Background */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-3xl border border-purple-500/30 blur-sm"
          />

          {/* Glow Effect */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-600/30 to-cyan-500/20 blur-2xl"
          />

          {/* Speaking Character Video Component */}
          <div className="relative z-10 w-72 h-96 lg:w-96 lg:h-full max-h-96">
            <SpeakingCharacter />
          </div>

          {/* Floating Info Cards */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-8 right-0 px-4 py-3 rounded-lg glass-effect text-sm font-semibold text-cyan-400 whitespace-nowrap"
          >
            ✨ Live AI Demo
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute -bottom-8 left-0 px-4 py-3 rounded-lg glass-effect text-sm font-semibold text-purple-400 whitespace-nowrap"
          >
            🎬 Interactive Experience
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
