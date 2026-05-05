import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Instagram, Send, MessageCircle } from 'lucide-react';
export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0d1323]">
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
            Get In Touch <span className="text-accent">.</span>
          </h2>
          <p className="text-slate-500 font-medium tracking-wider uppercase text-sm">
            Bog'lanish
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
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
            className="space-y-6">
            
            <h3 className="text-2xl font-display font-bold mb-6">
              Let's Connect!
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your visions. Feel free to reach out
              to me!
            </p>

            <div className="space-y-4">
              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-slate-800 hover:border-accent/50 transition-all group">
                
                <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Email</p>
                  <p className="text-white font-medium">hello@example.com</p>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-slate-800 hover:border-accent/50 transition-all group">
                
                <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Telegram</p>
                  <p className="text-white font-medium">@muhammad_dev</p>
                </div>
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="p-4 bg-card rounded-full border border-slate-800 hover:bg-accent hover:text-dark hover:border-accent transition-all">
                
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-4 bg-card rounded-full border border-slate-800 hover:bg-accent hover:text-dark hover:border-accent transition-all">
                
                <Instagram size={20} />
              </a>
            </div>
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
            className="bg-card p-8 rounded-3xl border border-slate-800">
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-400 mb-2">
                  
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-dark border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="John Doe" />
                
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-400 mb-2">
                  
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-dark border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="john@example.com" />
                
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-400 mb-2">
                  
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-dark border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="How can I help you?">
                </textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-accent text-dark font-bold rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2">
                
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

}