import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Linkedin, Github, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-4 bg-ocean-950/80 backdrop-blur-lg border-b border-ocean-900/50 shadow-lg shadow-ocean-950/20' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-500 to-biolume-turquoise flex items-center justify-center text-ocean-950 font-bold text-xl group-hover:scale-105 transition-transform duration-300">
              A
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-white group-hover:text-ocean-300 transition-colors duration-300">
              Amirtha<span className="text-biolume-cyan">.G</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-slate-300 hover:text-white font-medium text-sm transition-colors duration-300 py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-ocean-400 to-biolume-cyan group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            
            {/* Social Icons inside Navbar */}
            <div className="flex items-center space-x-4 border-l border-ocean-800/80 pl-6">
              <a 
                href="https://github.com/Amirthagk" 
                target="_blank" 
                rel="noreferrer" 
                className="text-slate-400 hover:text-white transition-colors duration-300 hover:scale-110 transform"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://linkedin.com/in/amirtha-varshini-gopalakrishnan-11999131b" 
                target="_blank" 
                rel="noreferrer" 
                className="text-slate-400 hover:text-white transition-colors duration-300 hover:scale-110 transform"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2 rounded-lg focus:outline-none transition-colors duration-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-ocean-950/95 border-b border-ocean-900/50 backdrop-blur-xl transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
      }`}>
        <div className="px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-ocean-950/60 border border-transparent hover:border-ocean-900/40 transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
          
          {/* Mobile Social Actions */}
          <div className="flex items-center space-x-6 px-4 pt-4 border-t border-ocean-900/50">
            <a 
              href="https://github.com/Amirthagk" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center space-x-2 text-slate-400 hover:text-white"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a 
              href="https://linkedin.com/in/amirtha-varshini-gopalakrishnan-11999131b" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center space-x-2 text-slate-400 hover:text-white"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
