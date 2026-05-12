import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gold/20 flex items-center justify-between px-6 md:px-12 py-5">
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-baseline space-x-1"
      >
        <span className="text-2xl font-serif font-bold tracking-tighter text-gold-dark">GOLD GLOW</span>
        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Manila</span>
      </motion.div>

      <div className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-600">
        <a href="#rates" className="hover-gold-border">Rates</a>
        <a href="#collections" className="hover-gold-border">Collections</a>
        <a href="#services" className="hover-gold-border">Services</a>
        <a href="#location" className="hover-gold-border">Locations</a>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center"
      >
        <button className="bg-luxury-ink text-white px-8 py-2.5 rounded-sm text-[11px] uppercase tracking-widest hover:bg-gold-dark transition-colors duration-300 shadow-sm font-medium">
          Book Appraisal
        </button>
      </motion.div>
    </nav>
  );
}
