import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

const PEDRO_GIL_LOCATION = { lat: 14.5772, lng: 120.9850 }; // Approximate Pedro Gil area

function MarkerWithInfoWindow() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdvancedMarker 
        ref={markerRef} 
        position={PEDRO_GIL_LOCATION} 
        onClick={() => setOpen(true)}
      >
        <Pin background="#D4AF37" glyphColor="#fff" borderColor="#A67C00" />
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onCloseClick={() => setOpen(false)}>
          <div className="p-2 max-w-[200px]">
            <h3 className="font-serif font-bold text-lg mb-1">Ginto Gold Jewelry</h3>
            <p className="text-xs text-luxury-ink/70 mb-3 text-pretty">
              Pedro Gil St, Ermita, Manila, 1000 Metro Manila
            </p>
            <div className="flex flex-col space-y-1 text-[10px] uppercase tracking-wider font-semibold">
              <span className="text-green-600">● Open until 7 PM</span>
              <span className="opacity-60">Highly Rated • 4.9 ★</span>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default function LocationMap() {
  if (!hasValidKey) {
    return (
      <section id="location" className="py-24 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-luxury-ink/5">
             <h2 className="text-3xl font-serif mb-6">Visit Our Branch</h2>
             <p className="text-luxury-ink/60 mb-8 max-w-md mx-auto">
                (Google Maps API Key required to render the interactive map. Please add GOOGLE_MAPS_PLATFORM_KEY to your Secrets.)
             </p>
             <div className="flex flex-col items-center space-y-4">
                <p className="text-lg font-serif">Pedro Gil, Ermita, Manila</p>
                <a 
                  href="https://www.google.com/maps/search/Pedro+Gil+St+Gold+Jewelry" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-luxury-ink text-luxury-cream px-8 py-3 rounded-full flex items-center space-x-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>View on Google Maps</span>
                </a>
             </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="location" className="py-24 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-0 rounded-[3rem] overflow-hidden shadow-2xl bg-white border border-luxury-ink/5">
          <div className="lg:col-span-1 p-12 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-dark italic mb-4">Find Us</p>
            <h2 className="text-4xl font-serif mb-8">Visit Our Flagship Store</h2>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <p className="font-bold mb-1">Pedro Gil Branch</p>
                  <p className="text-sm text-luxury-ink/60">Pedro Gil St, Ermita, Manila, 1000 Metro Manila</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <p className="font-bold mb-1">Call Us</p>
                  <p className="text-sm text-luxury-ink/60">+63 (02) 812 3456</p>
                  <p className="text-sm text-luxury-ink/60">+63 917 123 4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-gold-dark" />
                </div>
                <div>
                  <p className="font-bold mb-1">Store Hours</p>
                  <p className="text-sm text-luxury-ink/60">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-sm text-luxury-ink/60">Sun: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>

            <button className="mt-12 w-full luxury-gradient font-bold text-sm uppercase tracking-widest text-luxury-cream py-4 rounded-xl flex items-center justify-center space-x-2">
              <ExternalLink className="w-4 h-4" />
              <span>Get Directions</span>
            </button>
          </div>
          
          <div className="lg:col-span-2 h-[500px] lg:h-auto min-h-[400px]">
            <APIProvider apiKey={API_KEY} version="weekly">
              <Map
                defaultCenter={PEDRO_GIL_LOCATION}
                defaultZoom={15}
                mapId="GOLD_STORE_LOCATOR"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
                disableDefaultUI={true}
              >
                <MarkerWithInfoWindow />
              </Map>
            </APIProvider>
          </div>
        </div>
      </div>
    </section>
  );
}
