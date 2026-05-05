import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5
            }}
            className="flex items-center gap-3 mb-6">
            
            <span className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full border border-accent/20">
              Salom! Hello! 👋
            </span>
            <span className="text-slate-400 text-sm font-medium">
              16 y.o. Student
            </span>
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5,
              delay: 0.1
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6">
            
            I'm Muhammad. <br />
            <span className="text-slate-400">Learning IT & </span>
            <span className="text-accent">English.</span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5,
              delay: 0.2
            }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            
            A passionate 16-year-old student from Uzbekistan. I'm on a journey
            to master programming and the English language, building my future
            one line of code at a time.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5,
              delay: 0.3
            }}
            className="flex flex-wrap items-center gap-4">
            
            <a
              href="#contact"
              className="px-8 py-4 bg-accent text-dark font-semibold rounded-full hover:bg-white transition-colors flex items-center gap-2">
              
              Get in Touch <ArrowRight size={18} />
            </a>
            <a
              href="#skills"
              className="px-8 py-4 bg-card text-white font-semibold rounded-full hover:bg-card-hover border border-slate-800 transition-colors flex items-center gap-2">
              
              <Terminal size={18} /> See My Skills
            </a>
          </motion.div>
        </div>
      </div>
    </section>);

}