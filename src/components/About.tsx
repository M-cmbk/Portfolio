import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BookOpen, Target, User } from 'lucide-react';
export function About() {
  return (
    <section id="about" className="py-24 bg-dark relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.5
          }}
          className="mb-16">
          
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            About Me <span className="text-accent">.</span>
          </h2>
          <p className="text-slate-500 font-medium tracking-wider uppercase text-sm">
            Men haqimda
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: 0.2
            }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed">
            
            <p>
              Hi! I'm Muhammad, a 16-year-old student based in Uzbekistan. I
              have a strong passion for technology and communication. Right now,
              my main focus is learning Information Technology and improving my
              English skills.
            </p>
            <p>
              I believe that combining technical skills with global
              communication is the key to creating impactful solutions. Whether
              I'm debugging a piece of code or learning new vocabulary, I
              approach every challenge with curiosity and determination.
            </p>
            <p>
              My ultimate goal is to become a professional software developer
              and work on projects that make a difference, while being able to
              collaborate with people from all around the world.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: 0.4
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="bg-card p-6 rounded-2xl border border-slate-800 hover:border-accent/50 transition-colors">
              <User className="text-accent mb-4" size={28} />
              <h3 className="font-display font-bold text-xl mb-1">Age</h3>
              <p className="text-slate-400">16 Years Old</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-slate-800 hover:border-accent/50 transition-colors">
              <MapPin className="text-accent mb-4" size={28} />
              <h3 className="font-display font-bold text-xl mb-1">Location</h3>
              <p className="text-slate-400">Uzbekistan</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-slate-800 hover:border-accent/50 transition-colors">
              <BookOpen className="text-accent mb-4" size={28} />
              <h3 className="font-display font-bold text-xl mb-1">Studies</h3>
              <p className="text-slate-400">IT & English</p>
            </div>
            <div className="bg-card p-6 rounded-2xl border border-slate-800 hover:border-accent/50 transition-colors">
              <Target className="text-accent mb-4" size={28} />
              <h3 className="font-display font-bold text-xl mb-1">Goal</h3>
              <p className="text-slate-400">Software Developer</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}