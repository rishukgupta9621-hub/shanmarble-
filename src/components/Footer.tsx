import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LogoSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="goldGradientFooter" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#BF953F" />
        <stop offset="25%" stopColor="#FCF6BA" />
        <stop offset="50%" stopColor="#B38728" />
        <stop offset="75%" stopColor="#FBF5B7" />
        <stop offset="100%" stopColor="#AA771C" />
      </linearGradient>
      <linearGradient id="goldGradientDarkFooter" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#AA771C" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8A5A19" />
      </linearGradient>
      <filter id="textureFooter">
        <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.15 0" in="noise" result="coloredNoise" />
        <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
        <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
      </filter>
    </defs>
    
    {/* Background Circle with slight texture */}
    <circle cx="100" cy="100" r="98" fill="#111111" filter="url(#textureFooter)" />
    
    {/* Outer Gold Ring */}
    <circle cx="100" cy="100" r="92" fill="none" stroke="url(#goldGradientFooter)" strokeWidth="3" />
    
    {/* Inner Gold Ring */}
    <circle cx="100" cy="100" r="86" fill="none" stroke="url(#goldGradientDarkFooter)" strokeWidth="1" opacity="0.5" />
    
    {/* Diamond Icon */}
    <g transform="translate(100, 65) rotate(45)">
      <rect x="-22" y="-22" width="44" height="44" fill="none" stroke="url(#goldGradientFooter)" strokeWidth="3.5" strokeLinejoin="round" />
      <line x1="-22" y1="0" x2="22" y2="0" stroke="url(#goldGradientFooter)" strokeWidth="2" />
      <line x1="0" y1="-22" x2="0" y2="22" stroke="url(#goldGradientFooter)" strokeWidth="2" />
    </g>
    
    {/* Text */}
    <text x="100" y="138" fontFamily="Georgia, serif" fontSize="38" fill="url(#goldGradientFooter)" textAnchor="middle" fontWeight="bold" letterSpacing="1.5">SHAN</text>
    <text x="100" y="158" fontFamily="Arial, sans-serif" fontSize="12" fill="url(#goldGradientFooter)" textAnchor="middle" letterSpacing="3" fontWeight="600">MARBLEXPERT</text>
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      // Reset after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <>
      {/* Light Upper Footer / CTA Section */}
      <div className="bg-stone-100 py-16 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 mb-4">Ready to Transform Your Space?</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto mb-8 text-lg">
            Contact us today for a free consultation. Our experts are ready to help you choose the perfect stone for your dream project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/quote" className="bg-[#FFB800] text-zinc-900 px-8 py-3 rounded-sm font-semibold hover:bg-[#e6a600] transition-colors shadow-sm">
              Get a Free Quote
            </Link>
            <Link to="/contact" className="bg-white text-zinc-900 border border-zinc-200 px-8 py-3 rounded-sm font-semibold hover:bg-zinc-50 transition-colors shadow-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <footer className="bg-zinc-900 text-zinc-300 pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <LogoSVG className="w-12 h-12 drop-shadow-md" />
              <div>
                <h2 className="text-xl font-bold leading-none tracking-tight text-white">Shan Marble<span className="text-[#FFB800]">Xpert</span></h2>
              </div>
            </div>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
              Premium marble, granite, and stone solutions for residential and commercial projects. Expert installation and polishing services.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com/@shan.marblexpert.25?si=S6fiUdUTfYDpv3zj" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Our Services</Link></li>
              <li><Link to="/products" className="hover:text-amber-400 transition-colors">Product Catalog</Link></li>
              <li><Link to="/portfolio" className="hover:text-amber-400 transition-colors">Project Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-amber-400 transition-colors">Marble Care Blog</Link></li>
              <li><Link to="/quote" className="hover:text-amber-400 transition-colors">Get a Quote</Link></li>
              <li><Link to="/admin" className="hover:text-amber-400 transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>R.NO. 1748 Ambedkar Chawl, Dhaniv Baug,<br />Pelhar Road, Tal-Vasai, Nallasopara(E),<br />Palghar-401209</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="flex items-center gap-3">
                  <a href="tel:+919702260091" className="hover:text-amber-400 transition-colors">+91 9702260091</a>
                  <span className="text-zinc-600">|</span>
                  <a href="https://wa.me/919702260091" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-emerald-500 hover:text-emerald-400 transition-colors">
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <span>marblexpert25@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Newsletter</h3>
            <p className="text-sm text-zinc-400 mb-4">Subscribe to get updates on new stone arrivals and care tips.</p>
            {status === 'success' ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-sm text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Thanks for subscribing!
              </div>
            ) : (
              <form className="flex" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  disabled={status === 'loading'}
                  className="bg-zinc-800 text-white px-4 py-2 w-full rounded-l-sm focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm disabled:opacity-50"
                  required
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-amber-500 text-zinc-900 px-4 py-2 rounded-r-sm hover:bg-amber-400 transition-colors flex items-center justify-center disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <div className="w-4 h-4 border-2 border-zinc-900 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 text-sm text-zinc-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Shan MarbleXpert. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
