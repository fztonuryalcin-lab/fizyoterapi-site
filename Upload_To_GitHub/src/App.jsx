import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Conditions from './components/Conditions';
import TreatmentBanner from './components/TreatmentBanner';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BlogSection from './components/BlogSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Conditions />
        <TreatmentBanner />
        <About />
        <Testimonials />
        <FAQ />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
