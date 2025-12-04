import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import CloudWarehouse from './components/CloudWarehouse';
import Traceability from './components/Traceability';
import ProductShowcase from './components/ProductShowcase';
import AiConsultant from './components/AiConsultant';
import Impact from './components/Impact';
import Footer from './components/Footer';
import ArExperience from './components/ArExperience';
import GlobalNetwork from './components/GlobalNetwork';

function App() {
  const [isArOpen, setIsArOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-grow">
        <Hero onOpenAR={() => setIsArOpen(true)} />
        <Features />
        <section id="warehouse">
          <CloudWarehouse />
        </section>
        <ProductShowcase />
        <GlobalNetwork />
        <Traceability />
        <AiConsultant />
        <Impact />
      </main>
      <Footer />
      
      {/* Full Screen AR Overlay */}
      <ArExperience isOpen={isArOpen} onClose={() => setIsArOpen(false)} />
    </div>
  );
}

export default App;