import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calculator, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { db } from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function Quote() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    material: '',
    area: '',
    name: '',
    email: '',
    phone: '',
    details: ''
  });

  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (trackingId) {
      navigator.clipboard.writeText(trackingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCalculate = () => {
    // Basic mock calculation logic
    const baseRate = formData.material === 'Italian Marble' ? 150 : 
                     formData.material === 'Granite' ? 80 : 
                     formData.material === 'Tiles' ? 40 : 100;
    
    const areaNum = parseFloat(formData.area) || 0;
    const total = baseRate * areaNum;
    
    setEstimatedPrice(total > 0 ? total : null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const customTrackingId = `${formData.email}${formData.phone.slice(-4)}`;
      
      await setDoc(doc(db, 'quoteRequests', customTrackingId), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.serviceType,
        details: formData.details || 'No additional details provided.',
        status: 'pending',
        createdAt: serverTimestamp()
      });
      
      setTrackingId(customTrackingId);
      setSubmitStatus('success');
      setStep(1);
      setFormData({
        serviceType: '',
        material: '',
        area: '',
        name: '',
        email: '',
        phone: '',
        details: ''
      });
      setEstimatedPrice(null);
    } catch (error) {
      console.error("Error adding document: ", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="py-20 bg-zinc-50 min-h-[80vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Get a Free Quote</h1>
            <p className="text-xl text-zinc-600">
              Use our estimator for a quick idea, or submit your details for an accurate quote.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-sm shadow-sm border border-emerald-100 flex flex-col items-center text-center max-w-2xl mx-auto"
          >
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-6" />
            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Quote Request Received!</h2>
            <p className="text-lg text-zinc-600 mb-6">
              Thank you for your interest. Our team will review your requirements and get back to you with a detailed quote within 24 hours.
            </p>

            {trackingId && (
              <div className="mb-8 p-6 bg-zinc-50 border border-zinc-200 rounded-sm w-full max-w-md">
                <p className="text-sm text-zinc-600 mb-2">Your Tracking ID:</p>
                <div className="flex items-center justify-between bg-white py-2 px-4 border border-zinc-200 rounded-sm">
                  <p className="font-mono font-bold text-2xl text-zinc-900 tracking-wider">{trackingId}</p>
                  <button
                    onClick={handleCopy}
                    className="p-2 text-zinc-500 hover:text-amber-600 hover:bg-amber-50 rounded-sm transition-colors flex items-center gap-2"
                    title="Copy Tracking ID"
                  >
                    {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-sm text-zinc-500 mt-3">Save this ID to track your request status on our tracking page.</p>
              </div>
            )}

            <button 
              onClick={() => {
                setSubmitStatus('idle');
                setTrackingId(null);
              }}
              className="bg-zinc-900 text-white px-8 py-3 rounded-sm font-medium hover:bg-amber-500 transition-colors"
            >
              Request Another Quote
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-zinc-50 min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Get a Free Quote</h1>
          <p className="text-xl text-zinc-600">
            Use our estimator for a quick idea, or submit your details for an accurate quote.
          </p>
        </motion.div>

        <div className="bg-white rounded-sm shadow-sm border border-zinc-100 overflow-hidden">
          <div className="flex border-b border-zinc-100">
            <button
              className={`flex-1 py-4 text-center font-medium transition-colors ${step === 1 ? 'bg-amber-50 text-amber-600 border-b-2 border-amber-500' : 'text-zinc-500 hover:bg-zinc-50'}`}
              onClick={() => setStep(1)}
            >
              1. Project Details
            </button>
            <button
              className={`flex-1 py-4 text-center font-medium transition-colors ${step === 2 ? 'bg-amber-50 text-amber-600 border-b-2 border-amber-500' : 'text-zinc-500 hover:bg-zinc-50'}`}
              onClick={() => setStep(2)}
            >
              2. Contact Info
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {step === 1 ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Service Type <span className="text-red-500">*</span></label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                      required
                    >
                      <option value="">Select Service</option>
                      <option value="Supply & Installation">Supply & Installation</option>
                      <option value="Installation Only">Installation Only</option>
                      <option value="Polishing & Restoration">Polishing & Restoration</option>
                      <option value="Custom Fabrication">Custom Fabrication</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Preferred Material <span className="text-red-500">*</span></label>
                    <select
                      value={formData.material}
                      onChange={(e) => {
                        setFormData({...formData, material: e.target.value});
                        setEstimatedPrice(null);
                      }}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                      required
                    >
                      <option value="">Select Material</option>
                      <option value="Italian Marble">Italian Marble</option>
                      <option value="Granite">Granite</option>
                      <option value="Tiles">Tiles</option>
                      <option value="Luxury Stone">Luxury Stone (Onyx, etc.)</option>
                      <option value="Not Sure">Not Sure Yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Approximate Area (sq. ft.) <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={formData.area}
                    onChange={(e) => {
                      setFormData({...formData, area: e.target.value});
                      setEstimatedPrice(null);
                    }}
                    placeholder="e.g., 500"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    required
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={handleCalculate}
                    className="flex items-center gap-2 text-amber-600 font-medium hover:text-amber-700 transition-colors"
                  >
                    <Calculator className="w-5 h-5" /> Calculate Estimate
                  </button>
                  
                  {estimatedPrice !== null && (
                    <div className="text-lg font-bold text-zinc-900">
                      Est: <span className="text-amber-500">${estimatedPrice.toLocaleString()}</span>*
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="bg-zinc-900 text-white px-8 py-3 rounded-sm font-medium hover:bg-zinc-800 transition-colors ml-auto"
                  >
                    Next Step
                  </button>
                </div>
                {estimatedPrice !== null && (
                  <p className="text-xs text-zinc-500 text-right">*This is a rough estimate. Final price depends on specific stone selection and site conditions.</p>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        if (val.length <= 10) {
                          setFormData({...formData, phone: val});
                        }
                      }}
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit phone number"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Additional Details or Questions</label>
                  <textarea
                    rows={4}
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  ></textarea>
                </div>

                <div className="pt-4 flex justify-between border-t border-zinc-100 items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-zinc-600 font-medium hover:text-zinc-900 transition-colors px-4 py-2"
                  >
                    Back
                  </button>
                  
                  {submitStatus === 'error' && (
                    <p className="text-red-500 text-sm">Error submitting request.</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-amber-500 text-zinc-900 px-8 py-3 rounded-sm font-semibold hover:bg-amber-400 transition-colors flex items-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? 'Submitting...' : (
                      <>Submit Request <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
