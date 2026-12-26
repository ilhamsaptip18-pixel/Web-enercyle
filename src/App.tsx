/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroScrollScene } from './components/HeroScrollScene';
import { TrustSection } from './components/TrustSection';
import { NumbersSection } from './components/NumbersSection';
import { ProductsSection } from './components/ProductsSection';
import { NewsSection } from './components/NewsSection';
import { CoFiringCalculator } from './components/CoFiringCalculator';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0D261C] selection:bg-[#1D7650]/20 selection:text-[#092117]">
      <Navbar />
      <HeroScrollScene />
      <TrustSection />
      <NumbersSection />
      <ProductsSection />
      <NewsSection />
      <CoFiringCalculator />
      <FaqSection />
      <Footer />
    </div>
  );
}
