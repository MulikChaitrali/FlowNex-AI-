import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Product from "./components/Product";
import Features from "./components/Features";
import Solutions from "./components/Solutions";
import Integrations from "./components/Integrations";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Resources from "./components/Resources";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-brand-50 text-brand-950 font-sans selection:bg-brand-400/30 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <div className="relative -mt-12 md:-mt-20 z-[5] bg-white rounded-t-[40px] md:rounded-t-[80px] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          <Product />
        </div>
        <div className="relative -mt-12 md:-mt-20 z-10 bg-brand-950 rounded-t-[40px] md:rounded-t-[80px] overflow-hidden text-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <Features />
          <Solutions />
        </div>
        <div className="relative -mt-12 md:-mt-20 z-20 bg-white rounded-t-[40px] md:rounded-t-[80px] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          <Integrations />
          <Pricing />
        </div>
        <div className="relative -mt-12 md:-mt-20 z-30 bg-brand-50 rounded-t-[40px] md:rounded-t-[80px] overflow-hidden text-brand-950 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <Resources />
        </div>
        <div className="relative -mt-12 md:-mt-20 z-40 bg-brand-950 rounded-t-[40px] md:rounded-t-[80px] overflow-hidden text-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <Testimonials />
        </div>
        <div className="relative -mt-12 md:-mt-20 z-50 bg-brand-400 rounded-t-[40px] md:rounded-t-[80px] overflow-hidden text-brand-950 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <CTA />
        </div>
      </main>
      <div className="relative z-50 bg-brand-950 text-gray-400">
        <Footer />
      </div>
    </div>
  );
}

export default App;
