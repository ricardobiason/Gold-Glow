import { motion } from 'motion/react';
import { TrendingUp, ShieldCheck, Award } from 'lucide-react';

const rates = [
  { type: '24K Pure Gold', price: '₱4,250', unit: 'per gram', trend: '+0.5%' },
  { type: '22K Standard Gold', price: '₱3,890', unit: 'per gram', trend: '+0.4%' },
  { type: '18K Jewelry Gold', price: '₱3,180', unit: 'per gram', trend: '+0.8%' },
];

export default function Rates() {
  return (
    <section id="rates" className="py-24 bg-luxury-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.3em] mb-4 block italic">Live Market Updates</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Today's Gold Rates</h2>
          <div className="w-24 h-px bg-gold-dark mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rates.map((rate, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 border border-gold/10 hover:border-gold/30 transition-all duration-300 shadow-sm group"
            >
              <div className="flex justify-between items-start mb-6">
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-500">{rate.type}</p>
                <div className="flex items-center text-green-600 text-[10px] font-bold">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {rate.trend}
                </div>
              </div>
              <div className="mb-4">
                <span className="text-4xl font-serif font-bold text-luxury-ink">{rate.price}</span>
                <span className="text-xs text-gray-400 ml-2 uppercase tracking-tighter italic">{rate.unit}</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-relaxed group-hover:text-gold-dark transition-colors">
                *Prices are subject to change based on the global gold market and local demand.
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 pt-16 border-t border-gold/10">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white flex items-center justify-center border border-gold/20 flex-shrink-0">
               <ShieldCheck className="w-6 h-6 text-gold-dark" />
            </div>
            <div>
              <h4 className="font-serif text-lg mb-2">Authenticated Purity</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Each piece undergoes multi-stage verification including acid and electronic testing to guarantee caratage.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white flex items-center justify-center border border-gold/20 flex-shrink-0">
               <Award className="w-6 h-6 text-gold-dark" />
            </div>
            <div>
              <h4 className="font-serif text-lg mb-2">Competitive Rates</h4>
              <p className="text-xs text-gray-500 leading-relaxed">We provide the most competitive buy-and-sell rates in Metro Manila, matched to real-time global spot prices.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white flex items-center justify-center border border-gold/20 flex-shrink-0">
               <TrendingUp className="w-6 h-6 text-gold-dark" />
            </div>
            <div>
              <h4 className="font-serif text-lg mb-2">Investment Grade</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Our gold bars are mint-poured and serialized, perfect for long-term wealth preservation and portfolio hedging.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
