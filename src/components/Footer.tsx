import React from 'react';
import { Code2 } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-dark py-8 border-t border-slate-800">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xl font-display font-bold text-white">
          <Code2 className="text-accent" />
          <span>
            Muhammad<span className="text-accent">.</span>
          </span>
        </div>

        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Muhammad. All rights reserved.
        </p>

        <div className="text-slate-500 text-sm flex items-center gap-1">
          Made with <span className="text-accent">♥</span> in Uzbekistan
        </div>
      </div>
    </footer>);

}