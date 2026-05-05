import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Rocket, Star } from 'lucide-react';
export function Journey() {
  const milestones = [
  {
    title: 'Started Learning English',
    date: 'Past',
    description:
    'Began focusing on grammar, vocabulary, and basic communication to build a strong foundation.',
    icon: <Star size={20} />,
    status: 'completed'
  },
  {
    title: 'Diving into IT & Web Dev',
    date: 'Present',
    description:
    'Currently learning HTML, CSS, and the basics of JavaScript. Building small projects and practicing problem-solving.',
    icon: <Rocket size={20} />,
    status: 'current'
  },
  {
    title: 'Mastering JS & Speaking Fluently',
    date: 'Next Year Goal',
    description:
    'Aiming to build complex web applications using modern frameworks and achieve a solid B2 level in spoken English.',
    icon: <Calendar size={20} />,
    status: 'future'
  }];

  return (
    <section id="journey" className="py-24 bg-dark">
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
            Learning Journey <span className="text-accent">.</span>
          </h2>
          <p className="text-slate-500 font-medium tracking-wider uppercase text-sm">
            O'quv Jarayoni
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-800">
            {milestones.map((item, index) =>
            <motion.div
              key={index}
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
                duration: 0.5,
                delay: index * 0.2
              }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
                <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-dark shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm ${item.status === 'current' ? 'bg-accent text-dark' : 'bg-card text-slate-400 border-slate-800'}`}>
                
                  {item.icon}
                </div>

                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 rounded-2xl border border-slate-800 hover:border-accent/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-xl text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${item.status === 'current' ? 'bg-accent/10 text-accent' : 'bg-slate-800 text-slate-300'}`}>
                  
                    {item.date}
                  </span>
                  <p className="text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}