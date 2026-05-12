import { motion } from 'motion/react';
import { Camera, Shield, MessageCircle } from 'lucide-react';

export default function Funnel() {
  return (
    <section id="services" className="bg-luxury-ink text-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
           <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
           >
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Private & Secure <br/> Consultations</h2>
            <p className="text-white/60 mb-10 leading-relaxed text-sm md:text-base">
              For high-value transactions and investment strategy, we provide a private consultation room at our Pedro Gil branch. Discuss your portfolio with our certified gemologists in complete confidentiality.
            </p>
            <ul className="space-y-4 mb-12">
              <li className="flex items-center space-x-3 text-sm">
                <Shield className="w-4 h-4 text-gold" />
                <span>Encrypted digital valuation reports</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Shield className="w-4 h-4 text-gold" />
                <span>Direct bank transfer or secure cash disbursement</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Shield className="w-4 h-4 text-gold" />
                <span>Certified appraisals for insurance purposes</span>
              </li>
            </ul>
            <button className="bg-gold text-white px-10 py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em] shadow-lg hover:bg-gold-dark hover:shadow-xl transition-all duration-300 active:scale-95">
              Schedule Private Appraisal
            </button>
           </motion.div>

           <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-white/5 rounded-sm overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1576426863848-c21f53c60b19?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-110" 
                  alt="Appraisal"
                />
              </div>
              <div className="aspect-square bg-white/5 rounded-sm overflow-hidden translate-y-8 group">
                <img 
                  src="https://images.unsplash.com/photo-1610332822989-130ab9b76b25?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-110" 
                  alt="Gold bars"
                />
              </div>
           </div>
        </div>

        {/* Call to Action Grid */}
        <div className="grid md:grid-cols-3 border-t border-white/10 pt-16 gap-12">
          <div className="text-center">
            <h3 className="font-serif text-2xl mb-4 italic">Sell Your Gold</h3>
            <p className="text-xs text-white/50 mb-6 leading-relaxed">Fast, transparent process. Get paid instantly for your old, broken, or unwanted gold jewelry based on today's spot price.</p>
            <a href="#" className="inline-flex items-center text-[10px] uppercase tracking-widest font-bold text-gold hover:text-white transition-colors">
              Process Overview <span className="ml-2">→</span>
            </a>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-2xl mb-4 italic">Curated Auctions</h3>
            <p className="text-xs text-white/50 mb-6 leading-relaxed">Join our monthly private auctions for rare estate pieces and antique Filipino craftsmanship. Collector pieces available.</p>
            <a href="#" className="inline-flex items-center text-[10px] uppercase tracking-widest font-bold text-gold hover:text-white transition-colors">
              View Schedule <span className="ml-2">→</span>
            </a>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-2xl mb-4 italic">Layaway Plans</h3>
            <p className="text-xs text-white/50 mb-6 leading-relaxed">Acquire your heirlooms with flexibility. 0% interest layaway plans for up to 6 months on all display collections.</p>
            <a href="#" className="inline-flex items-center text-[10px] uppercase tracking-widest font-bold text-gold hover:text-white transition-colors">
              Learn More <span className="ml-2">→</span>
            </a>
          </div>
        </div>

        <div className="mt-24 bg-white/5 p-12 rounded-sm text-center">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 italic">Stay Connected</p>
          <h3 className="text-3xl font-serif mb-8 italic">Follow the Journey of Aurum Manila</h3>
          <div className="flex justify-center space-x-12">
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-luxury-ink transition-all">
                <Camera className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Instagram</span>
            </div>
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-luxury-ink transition-all">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
