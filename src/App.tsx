/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhySection from './components/WhySection';
import ProcessFlow from './components/ProcessFlow';
import Modules from './components/Modules';
import LiveStatus from './components/LiveStatus';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-background">
      <AnimatePresence>
        <Navbar />
        <main>
          <Hero />
          <WhySection />
          <ProcessFlow />
          <Modules />
          <LiveStatus />
          <CTASection />
        </main>
        <Footer />
      </AnimatePresence>

      {/* Global Background Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(#E2E8F0 1px, transparent 1px), linear-gradient(90deg, #E2E8F0 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />
    </div>
  );
}

