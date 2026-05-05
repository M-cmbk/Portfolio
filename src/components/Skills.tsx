import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Terminal, Cpu, MessageSquare, BookA } from 'lucide-react';
export function Skills() {
  const itSkills = [
  {
    name: 'HTML & CSS',
    level: 85,
    icon: <Code size={20} />
  },
  {
    name: 'JavaScript Basics',
    level: 60,
    icon: <Terminal size={20} />
  },
  {
    name: 'Problem Solving',
    level: 75,
    icon: <Cpu size={20} />
  }];

  const englishSkills = [
  {
    name: 'Reading & Grammar',
    level: 70,
    icon: <BookA size={20} />
  },
  {
    name: 'Speaking (B1 Level)',
    level: 65,
    icon: <MessageSquare size={20} />
  },
  {
    name: 'Vocabulary',
    level: 80,
    icon: <Globe size={20} />
  }];

  return (
    <section id="skills" className="py-24 bg-[#0d1323]">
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
          className="mb-16 text-center">
          
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            My Skills <span className="text-accent">.</span>
          </h2>
          <p className="text-slate-500 font-medium tracking-wider uppercase text-sm">
            Mening Ko'nikmalarim
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* IT Skills */}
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
              duration: 0.5,
              delay: 0.2
            }}
            className="bg-card p-8 rounded-3xl border border-slate-800">
            
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 rounded-xl text-accent">
                <Terminal size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold">IT Skills</h3>
            </div>

            <div className="space-y-8">
              {itSkills.map((skill, index) =>
              <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2 text-slate-200 font-medium">
                      <span className="text-slate-400">{skill.icon}</span>
                      {skill.name}
                    </div>
                    <span className="text-accent font-mono text-sm">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                    initial={{
                      width: 0
                    }}
                    whileInView={{
                      width: `${skill.level}%`
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5 + index * 0.1
                    }}
                    className="h-full bg-accent rounded-full" />
                  
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* English Skills */}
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
              duration: 0.5,
              delay: 0.4
            }}
            className="bg-card p-8 rounded-3xl border border-slate-800">
            
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-accent/10 rounded-xl text-accent">
                <Globe size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold">English</h3>
            </div>

            <div className="space-y-8">
              {englishSkills.map((skill, index) =>
              <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2 text-slate-200 font-medium">
                      <span className="text-slate-400">{skill.icon}</span>
                      {skill.name}
                    </div>
                    <span className="text-accent font-mono text-sm">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                    initial={{
                      width: 0
                    }}
                    whileInView={{
                      width: `${skill.level}%`
                    }}
                    viewport={{
                      once: true
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5 + index * 0.1
                    }}
                    className="h-full bg-accent rounded-full" />
                  
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}