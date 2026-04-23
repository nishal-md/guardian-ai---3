import { motion } from 'motion/react';
import { Shield, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const navLinks = [
    { name: 'Platform', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary-cyan" />
          <span className="text-xl font-bold tracking-tighter text-text-primary uppercase">
            Guardian <span className="text-primary-blue">AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium text-text-primary hover:text-primary-cyan transition-colors duration-200">
            Login
          </button>
          <button className="bg-primary-blue hover:bg-primary-blue/90 text-white px-5 py-2.5 rounded-sm text-sm font-semibold tracking-tight transition-all duration-200 flex items-center gap-2 group">
            Launch Platform
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
