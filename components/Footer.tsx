'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: ['SEO', 'Social Media', 'Branding', 'Web Development', 'AI Solutions'],
    Company: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
    Resources: ['Case Studies', 'Documentation', 'FAQ', 'Support', 'Pricing'],
    Legal: ['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Disclaimer'],
  };

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-gray-700/50 overflow-hidden">
      {/* Background Glow */}
      <motion.div
        animate={{
          y: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white font-bold">NP</span>
              </div>
              <span className="text-white font-bold text-xl">Naya Prayog</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Transforming businesses through innovative AI-powered digital solutions and strategic marketing excellence.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    className="w-10 h-10 rounded-lg bg-slate-900/40 border border-gray-700/50 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map((section, sectionIndex) => (
            <motion.div
              key={section[0]}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                {section[0]}
              </h3>
              <ul className="space-y-3">
                {section[1].map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-12 border-t border-gray-700/50 grid grid-cols-1 sm:grid-cols-3 gap-8"
        >
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <a
                href="mailto:support@nayaprayog.com"
                className="text-white font-semibold hover:text-cyan-400 transition-colors"
              >
                support@nayaprayog.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-gray-400 text-sm">Phone</p>
              <a
                href="tel:+91 7991327022"
                className="text-white font-semibold hover:text-cyan-400 transition-colors"
              >
                +91 9876 543 210
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-gray-400 text-sm">Location</p>
              <p className="text-white font-semibold">
                Atrauliya,Azamgarh, UP, India, 223223
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-gray-700/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Naya Prayog Technology. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
