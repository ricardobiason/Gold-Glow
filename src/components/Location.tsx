import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const PEDRO_GIL_LOCATION = { lat: 14.5755, lng: 120.9840 };
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold-dark text-xs font-bold uppercase tracking-[0.3em] mb-4 block italic">Our Flagship Store</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Visit us in the heart <br/> of Pedro Gil</h2>
            <p className="text-gray-600 mb-10 leading-relaxed max-w-md">
              Located within the prestige of Robinsons Place Manila, our flagship branch offers a secure and luxurious environment for your gold investments and jewelry consultations.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-gold-dark mt-1" />
                <div>
                  <p className="font-bold text-sm uppercase tracking-widest mb-1">Address</p>
                  <p className="text-sm text-gray-500">Unit G-12, Ground Floor, Robinsons Place<br/>Pedro Gil Cor. Adriatico St., Ermita, Manila</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="w-5 h-5 text-gold-dark mt-1" />
                <div>
                  <p className="font-bold text-sm uppercase tracking-widest mb-1">Hours</p>
                  <p className="text-sm text-gray-500">Monday - Sunday: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-5 h-5 text-gold-dark mt-1" />
                <div>
                  <p className="font-bold text-sm uppercase tracking-widest mb-1">Concierge</p>
                  <p className="text-sm text-gold-dark font-semibold">+63 2 8555 0000</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <button className="bg-gold text-white px-10 py-4 text-[10px] uppercase font-bold tracking-[0.3em] shadow-lg hover:bg-gold-dark hover:shadow-xl transition-all duration-300 active:scale-95">
                Get Directions on Maps
              </button>
            </div>
          </div>

          <div className="h-[500px] bg-slate-100 rounded-sm overflow-hidden shadow-2xl relative border-8 border-luxury-cream">
            {GOOGLE_MAPS_API_KEY ? (
               <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
                <Map
                  defaultCenter={PEDRO_GIL_LOCATION}
                  defaultZoom={17}
                  gestureHandling={'greedy'}
                  disableDefaultUI={true}
                  mapId="LuxuryMap"
                >
                  <Marker position={PEDRO_GIL_LOCATION} />
                </Map>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 text-center p-8">
                <MapPin className="w-12 h-12 text-gold-dark mb-4 opacity-50" />
                <p className="text-sm text-gray-400 max-w-xs">Map view is currently unavailable. Please configure your Google Maps API Key in settings.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
