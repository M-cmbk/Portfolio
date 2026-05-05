import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-dark text-white selection:bg-accent selection:text-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>);

}