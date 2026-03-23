import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
  { name: 'Track Request', path: '/track' },
  { name: 'Admin', path: '/admin' },
];

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LogoSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#BF953F" />
        <stop offset="25%" stopColor="#FCF6BA" />
        <stop offset="50%" stopColor="#B38728" />
        <stop offset="75%" stopColor="#FBF5B7" />
        <stop offset="100%" stopColor="#AA771C" />
      </linearGradient>
      <linearGradient id="goldGradientDark" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#AA771C" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8A5A19" />
      </linearGradient>
      <filter id="texture">
        <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.15 0" in="noise" result="coloredNoise" />
        <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
        <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
      </filter>
    </defs>
    
    {/* Background Circle with slight texture */}
    <circle cx="100" cy="100" r="98" fill="#111111" filter="url(#texture)" />
    
    {/* Outer Gold Ring */}
    <circle cx="100" cy="100" r="92" fill="none" stroke="url(#goldGradient)" strokeWidth="3" />
    
    {/* Inner Gold Ring */}
    <circle cx="100" cy="100" r="86" fill="none" stroke="url(#goldGradientDark)" strokeWidth="1" opacity="0.5" />
    
    {/* Diamond Icon */}
    <g transform="translate(100, 65) rotate(45)">
      <rect x="-22" y="-22" width="44" height="44" fill="none" stroke="url(#goldGradient)" strokeWidth="3.5" strokeLinejoin="round" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="url(#goldGradient)" strokeWidth="2" />
      <line x1="0" y1="-22" x2="0" y2="22" stroke="url(#goldGradient)" strokeWidth="2" />
    </g>
    
    {/* Text */}
    <text x="100" y="138" fontFamily="Georgia, serif" fontSize="38" fill="url(#goldGradient)" textAnchor="middle" fontWeight="bold" letterSpacing="1.5">SHAN</text>
    <text x="100" y="158" fontFamily="Arial, sans-serif" fontSize="12" fill="url(#goldGradient)" textAnchor="middle" letterSpacing="3" fontWeight="600">MARBLEXPERT</text>
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
        scrolled ? 'bg-zinc-950/95 backdrop-blur-md shadow-lg border-zinc-800 py-3' : 'bg-zinc-950 border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <LogoSVG className="w-14 h-14 drop-shadow-md transition-transform duration-300 group-hover:scale-105" />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold leading-none tracking-tight text-white">Shan Marble<span className="text-[#FFB800]">Xpert</span></h1>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-medium mt-0.5">Premium Stone</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`relative text-sm font-medium transition-colors hover:text-[#FFB800] group py-1 ${
                      location.pathname === link.path ? 'text-[#FFB800]' : 'text-zinc-300'
                    }`}
                  >
                    {link.name}
                    <span 
                      className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#FFB800] transition-transform duration-300 origin-left ${
                        location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    ></span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 border-l border-zinc-800 pl-6">
              <div className="flex items-center gap-3">
                <a href="tel:+919702260091" className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#FFB800] transition-colors" title="Call Us">
                  <Phone className="w-4 h-4" />
                  <span>+91 9702260091</span>
                </a>
                <a href="https://wa.me/919702260091" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors" title="WhatsApp Us">
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
              <Link
                to="/quote"
                className="bg-[#FFB800] text-zinc-900 px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-[#e6a600] transition-colors shadow-sm"
              >
                Get Quote
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-zinc-300 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950 border-t border-zinc-800 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className={`relative inline-block text-lg font-medium transition-colors hover:text-[#FFB800] group py-1 ${
                        location.pathname === link.path ? 'text-[#FFB800]' : 'text-zinc-300'
                      }`}
                    >
                      {link.name}
                      <span 
                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#FFB800] transition-transform duration-300 origin-left ${
                          location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      ></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-zinc-800 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <a href="tel:+919702260091" className="flex items-center gap-2 text-lg font-medium text-white">
                    <Phone className="w-5 h-5" />
                    <span>+91 9702260091</span>
                  </a>
                  <a href="https://wa.me/919702260091" target="_blank" rel="noopener noreferrer" className="bg-emerald-900/50 text-emerald-400 p-2 rounded-full hover:bg-emerald-900 transition-colors">
                    <WhatsAppIcon className="w-6 h-6" />
                  </a>
                </div>
                <Link
                  to="/quote"
                  className="bg-[#FFB800] text-zinc-900 text-center px-5 py-3 rounded-sm text-lg font-bold hover:bg-[#e6a600] transition-colors"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
