import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Initialize theme from localStorage or the profile theme
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Scroll spy effect to check scrolled status and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Intersection observer for section tracking
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/90 dark:bg-[#0d1117]/90 backdrop-blur-xl border-b border-[#e7d6c8] dark:border-[#493529] shadow-md dark:shadow-[0_4px_24px_rgba(0,0,0,0.7)]'
          : 'py-5 bg-white dark:bg-[#0d1117] border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-8">
          
          {/* Logo Brand */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group font-display"
          >
            <div className="p-1.5 rounded-lg bg-[#ff963e]/12 border border-[#ff963e]/35 text-[#ff963e] group-hover:bg-[#ff963e] group-hover:text-white transition-colors duration-300 shadow-sm">
              <Terminal size={15} />
            </div>
            <div>
              <span className="text-sm md:text-base font-bold text-[#231a14] dark:text-[#fffaf5] tracking-wide block leading-none">
                ADARSH A
              </span>
              <span className="text-[10px] text-[#a8978b] font-mono tracking-tight block mt-0.5">
                Java Backend Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`px-3 py-1.5 rounded-md text-sm font-semibold font-mono border transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-[#231a14] bg-[#ff963e]/15 border-[#ff963e]/50 dark:text-[#ff963e] dark:bg-[#ff963e]/12 dark:border-[#ff963e]/40 shadow-sm'
                    : 'text-[#655043] dark:text-[#c8bcb3] hover:text-[#231a14] dark:hover:text-[#ffc16b] border-transparent hover:bg-[#f2e7dd] dark:hover:bg-[#1b1715]'
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-1.5 ml-2 rounded-lg border border-[#e7d6c8] bg-white hover:bg-[#fcf7f1] text-[#655043] dark:border-[#493529] dark:bg-[#1b1715] dark:hover:bg-[#261c16] dark:text-[#c8bcb3] dark:hover:text-[#ffc16b] transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Quick Resume Button — Neon Red with Neon Blue hover glow */}
            <button
              onClick={onOpenResume}
              className="ml-3 px-4 py-1.5 rounded-md text-sm font-mono font-bold bg-[#ff963e] hover:bg-[#ffad63] text-black transition-all shadow-md shadow-[#ff963e]/25 hover:shadow-[#ffc16b]/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              Resume
            </button>
          </div>

          {/* Mobile Theme & Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg border border-[#e7d6c8] bg-white text-[#655043] dark:border-[#493529] dark:bg-[#1b1715] dark:text-[#c8bcb3] transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg border border-[#e7d6c8] bg-white text-[#655043] dark:border-[#493529] dark:bg-[#1b1715] dark:text-[#c8bcb3] hover:text-[#231a14] dark:hover:text-[#fffaf5] transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white/98 dark:bg-[#0d1117]/98 border-b border-[#e7d6c8] dark:border-[#493529] backdrop-blur-2xl shadow-2xl py-4 px-4 flex flex-col space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold font-mono border transition-all ${
                activeSection === item.id
                  ? 'text-[#231a14] bg-[#ff963e]/15 border-[#ff963e]/50 dark:text-[#ff963e] dark:bg-[#ff963e]/12 dark:border-[#ff963e]/40'
                  : 'text-[#655043] dark:text-[#c8bcb3] hover:text-[#231a14] dark:hover:text-[#ffc16b] border-transparent hover:bg-[#fcf7f1] dark:hover:bg-[#1b1715]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenResume();
            }}
            className="w-full mt-2 py-3 rounded-lg text-sm font-bold font-mono text-center bg-[#ff963e] hover:bg-[#ffad63] text-black transition-all shadow-md shadow-[#ff963e]/25"
          >
            Open Resume
          </button>
        </div>
      )}
    </nav>
  );
};
