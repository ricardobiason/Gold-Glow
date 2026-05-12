import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row h-screen min-h-[700px] bg-white pt-16">
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md"
        >
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.3em] mb-5 block italic border-l-2 border-gold-dark pl-4">
            Since 1998 • Pedro Gil Branch
          </span>
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-8">
            Pure Elegance, <br/>
            <span className="italic font-light text-gray-400">Guaranteed Value.</span>
          </h1>
          <p className="text-gray-600 mb-10 leading-relaxed text-sm md:text-base font-medium">
            Experience the Philippines' most trusted destination for premium 24k gold jewelry and professional appraisal services. Conveniently located in the heart of Ermita.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1 border border-luxury-ink p-6 group cursor-pointer hover:bg-luxury-ink hover:text-white transition-all duration-500">
              <p className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-60 font-bold">The Collection</p>
              <div className="flex items-center justify-between">
                <p className="font-serif text-xl">Shop Jewelry</p>
                <div className="w-8 h-[1px] bg-current group-hover:w-12 transition-all" />
              </div>
            </div>
            <div className="flex-1 bg-gold p-6 text-white cursor-pointer hover:bg-gold-dark transition-all duration-500 shadow-lg shadow-gold/20">
              <p className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-80 font-bold">Instant Cash</p>
              <div className="flex items-center justify-between">
                <p className="font-serif text-xl">Sell Your Gold</p>
                <div className="w-8 h-[1px] bg-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full md:w-1/2 bg-[#E5E1DA] relative flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1573408302382-9944f0c294ce?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
            alt="Gold craft"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="relative w-4/5 md:w-3/4 aspect-[4/5] bg-white/10 backdrop-blur-sm border border-white/20 rounded-t-full shadow-2xl flex items-center justify-center overflow-hidden"
        >
          <div className="text-center px-10 z-10">
            <div className="w-20 h-[1px] bg-gold-dark mx-auto mb-8"></div>
            <h2 className="font-serif italic text-3xl md:text-5xl text-white mb-4 drop-shadow-lg">The Heirloom <br/> Series</h2>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/80">Available at Pedro Gil Branch</p>
          </div>
          
          <div className="absolute inset-0 z-0">
             <img 
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover scale-110" 
              alt="Heirloom"
            />
          </div>
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </div>
    </section>
  );
}
