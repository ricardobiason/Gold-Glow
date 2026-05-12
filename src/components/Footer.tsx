import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-baseline space-x-1 mb-6">
              <span className="text-2xl font-serif font-bold tracking-tighter text-gold-dark">GOLD GLOW</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Manila</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              The Philippines' premier destination for authentic gold jewelry and ethical investment solutions since 1998. Visit our Pedro Gil flagship boutique.
            </p>
          </div>
          
          <div>
            <h4 className="text-[11px] uppercase tracking-widest font-bold mb-6 text-luxury-ink">Navigation</h4>
            <ul className="space-y-4 text-xs text-gray-500">
              <li><a href="#rates" className="hover:text-gold-dark transition-colors">Gold Rates</a></li>
              <li><a href="#collections" className="hover:text-gold-dark transition-colors">Collections</a></li>
              <li><a href="#services" className="hover:text-gold-dark transition-colors">Services</a></li>
              <li><a href="#location" className="hover:text-gold-dark transition-colors">Boutique Locations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-widest font-bold mb-6 text-luxury-ink">Services</h4>
            <ul className="space-y-4 text-xs text-gray-500">
              <li><a href="#" className="hover:text-gold-dark transition-colors">Private Appraisals</a></li>
              <li><a href="#" className="hover:text-gold-dark transition-colors">Gold Buyback</a></li>
              <li><a href="#" className="hover:text-gold-dark transition-colors">Custom Jewelry</a></li>
              <li><a href="#" className="hover:text-gold-dark transition-colors">Investment Bars</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-widest font-bold mb-6 text-luxury-ink">Newsletter</h4>
            <p className="text-xs text-gray-500 mb-4">Receive weekly market updates and collection previews.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="flex-1 bg-gray-50 border border-gray-100 px-4 py-3 text-[10px] uppercase tracking-[0.2em] focus:outline-none focus:border-gold-dark"
              />
              <button className="bg-luxury-ink text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-gold-dark transition-all duration-300 active:scale-95 shadow-md">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-50 space-y-6 md:space-y-0">
          <div className="flex space-x-6">
            <Instagram className="w-4 h-4 text-gray-400 hover:text-gold-dark cursor-pointer transition-colors" />
            <Facebook className="w-4 h-4 text-gray-400 hover:text-gold-dark cursor-pointer transition-colors" />
            <Phone className="w-4 h-4 text-gray-400 hover:text-gold-dark cursor-pointer transition-colors" />
            <Mail className="w-4 h-4 text-gray-400 hover:text-gold-dark cursor-pointer transition-colors" />
          </div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
            © 2026 Gold Glow Jewelry. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
