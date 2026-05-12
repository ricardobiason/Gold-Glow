import { motion } from 'motion/react';

const products = [
  { 
    name: 'Royal Heritage Bangle', 
    category: '22K Gold', 
    price: '₱85,400', 
    img: 'https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    name: 'Minimalist 24K Bar', 
    category: 'Investment', 
    price: '₱42,500', 
    img: 'https://images.unsplash.com/photo-1610332822989-130ab9b76b25?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    name: 'Eternal Solitaire Link', 
    category: '18K White Gold', 
    price: '₱32,900', 
    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    name: 'Traditional Cebuano Hoop', 
    category: '21K Gold', 
    price: '₱18,200', 
    img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop' 
  },
];

export default function Collection() {
  return (
    <section id="collections" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4">
          <div className="max-w-md">
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.3em] mb-4 block italic">Seasonal Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif">Signature <br/> Collections</h2>
          </div>
          <button className="text-xs font-bold uppercase tracking-[0.2em] border-b-2 border-gold-dark pb-1 text-gold-dark hover:text-luxury-ink hover:border-luxury-ink transition-all">
            Browse All 2,400+ Pieces
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[3/4] bg-[#F5F5F5] overflow-hidden mb-6 relative">
                 <img 
                  src={product.img} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  alt={product.name}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                   <p className="text-[9px] font-bold uppercase tracking-widest text-gold-dark">Authentic</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 font-bold">{product.category}</p>
                <h3 className="font-serif text-lg mb-2 group-hover:text-gold-dark transition-colors">{product.name}</h3>
                <p className="font-medium text-sm text-luxury-ink">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
