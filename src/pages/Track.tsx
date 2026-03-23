import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function Track() {
  const [trackingId, setTrackingId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setIsSearching(true);
    setError(null);
    setResult(null);

    try {
      // Check quoteRequests first
      let docRef = doc(db, 'quoteRequests', trackingId.trim());
      let docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setResult({ type: 'Quote Request', ...docSnap.data() });
        setIsSearching(false);
        return;
      }

      // If not found, check contactMessages
      docRef = doc(db, 'contactMessages', trackingId.trim());
      docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setResult({ type: 'Contact Message', ...docSnap.data() });
      } else {
        setError("No request found with this Tracking ID. Please check the ID and try again.");
      }
    } catch (err) {
      console.error("Error fetching document:", err);
      setError("An error occurred while searching. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="relative py-20 min-h-[80vh] flex flex-col justify-center">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-zinc-900/80 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Track Your Request</h1>
          <p className="text-xl text-zinc-300">
            Enter your Tracking ID below to see the current status of your quote or message.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/95 backdrop-blur-md p-8 rounded-xl shadow-2xl border border-white/20 mb-8"
        >
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter Tracking ID (e.g., user@email.com1234)"
              className="flex-1 px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all font-mono"
              required
            />
            <button
              type="submit"
              disabled={isSearching}
              className="bg-zinc-900 text-white px-8 py-3 rounded-sm font-semibold hover:bg-amber-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shrink-0"
            >
              {isSearching ? 'Searching...' : <><Search className="w-5 h-5" /> Track Status</>}
            </button>
          </form>
        </motion.div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-50/95 backdrop-blur-md text-red-800 p-6 rounded-xl border border-red-200/50 flex items-start gap-3 shadow-xl"
          >
            <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold mb-1">Not Found</h3>
              <p>{error}</p>
            </div>
          </motion.div>
        )}

        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#f5f5f5] p-8 rounded-xl shadow-2xl border border-zinc-200"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-zinc-200 pb-6">
              <div>
                <span className="text-sm font-semibold text-amber-600 mb-2 block uppercase tracking-wider">{result.type}</span>
                <h2 className="text-3xl font-bold text-zinc-900">{result.name}</h2>
              </div>
              
              <div className="flex items-center gap-2">
                {result.status === 'accepted' ? (
                  <div className="bg-transparent border border-emerald-400 text-emerald-700 px-5 py-2 rounded-full flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Request Accepted
                  </div>
                ) : (
                  <div className="bg-transparent border border-amber-300 text-amber-700 px-5 py-2 rounded-full flex items-center gap-2 font-medium">
                    <Clock className="w-5 h-5" />
                    Pending Review
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 text-zinc-600">
              {result.status === 'accepted' ? (
                <p className="text-lg leading-relaxed">
                  Great news! Your request has been reviewed and accepted by our team. We will be in touch with you shortly to proceed with the next steps.
                </p>
              ) : (
                <p className="text-lg leading-relaxed">
                  Your request is currently in our queue. Our team is reviewing the details and will update the status soon. Thank you for your patience!
                </p>
              )}
              
              <div className="mt-8 pt-6 border-t border-zinc-200">
                <p className="text-sm text-zinc-500">
                  Submitted on: {result.createdAt ? result.createdAt.toDate().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  }) : 'Recently'}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
