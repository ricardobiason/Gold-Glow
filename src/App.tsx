/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rates from './components/Rates';
import Collection from './components/Collection';
import Funnel from './components/Funnel';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Rates />
        <Collection />
        <Funnel />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
