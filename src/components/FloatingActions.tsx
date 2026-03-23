import { useState, useEffect } from 'react';
import { Phone, Calculator, ArrowUp, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const area = (parseFloat(length) || 0) * (parseFloat(width) || 0);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Scroll to Top */}
        <AnimatePresence>
          {showScroll && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollTop}
              className="bg-zinc-800 text-white p-3 rounded-full shadow-lg hover:bg-[#FFB800] hover:text-zinc-900 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Calculator Button */}
        <button
          onClick={() => setShowCalc(true)}
          className="bg-zinc-900 text-white p-3.5 rounded-full shadow-lg hover:bg-[#FFB800] hover:text-zinc-900 transition-colors group relative"
          aria-label="Area Calculator"
        >
          <Calculator className="w-6 h-6" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-zinc-900 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Area Calculator
          </span>
        </button>

        {/* Call Button */}
        <a
          href="tel:+919702260091"
          className="bg-blue-600 text-white p-3.5 rounded-full shadow-lg hover:bg-blue-700 transition-colors group relative"
          aria-label="Call Us"
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-zinc-900 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call Us
          </span>
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919702260091"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 text-white p-3.5 rounded-full shadow-lg hover:bg-emerald-600 transition-colors group flex items-center justify-center"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="w-7 h-7" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out pl-0 group-hover:pl-2 font-medium">
            Chat with us
          </span>
        </a>
      </div>

      {/* Calculator Modal */}
      <AnimatePresence>
        {showCalc && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCalc(false)}
              className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="bg-zinc-900 p-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#FFB800]" />
                  <h3 className="font-semibold">Quick Area Calculator</h3>
                </div>
                <button onClick={() => setShowCalc(false)} className="text-zinc-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                <p className="text-sm text-zinc-600 mb-6">
                  Calculate the total square footage needed for your marble or granite project.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Length (in feet)</label>
                    <input
                      type="number"
                      min="0"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full border border-zinc-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFB800] focus:border-transparent"
                      placeholder="e.g. 12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Width (in feet)</label>
                    <input
                      type="number"
                      min="0"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      className="w-full border border-zinc-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFB800] focus:border-transparent"
                      placeholder="e.g. 10"
                    />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-zinc-50 rounded-lg border border-zinc-100 text-center">
                  <p className="text-sm text-zinc-500 mb-1">Total Estimated Area</p>
                  <p className="text-3xl font-bold text-zinc-900">
                    {area > 0 ? area.toFixed(2) : '0.00'} <span className="text-lg font-medium text-zinc-500">sq.ft</span>
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    to="/quote"
                    onClick={() => setShowCalc(false)}
                    className="block w-full text-center bg-[#FFB800] text-zinc-900 font-semibold py-2.5 rounded-md hover:bg-[#e6a600] transition-colors"
                  >
                    Get Quote for this Area
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
