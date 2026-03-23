import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Copy, Check } from 'lucide-react';
import { db } from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const customTrackingId = `${formData.email}${formData.phone.slice(-4)}`;
      
      await setDoc(doc(db, 'contactMessages', customTrackingId), {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      
      setTrackingId(customTrackingId);
      setSubmitStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error("Error adding document: ", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-20 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Contact Us</h1>
          <p className="text-xl text-zinc-600">
            Get in touch with our experts for inquiries, support, or to schedule a showroom visit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-sm shadow-sm border border-zinc-100"
          >
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Send us a Message</h2>
            
            {submitStatus === 'success' ? (
              <div className="bg-emerald-50 text-emerald-800 p-6 rounded-sm border border-emerald-200 flex flex-col items-center text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                <h3 className="text-lg font-semibold">Message Sent Successfully!</h3>
                <p className="text-emerald-700">Thank you for reaching out. We will get back to you shortly.</p>
                
                {trackingId && (
                  <div className="mt-4 p-4 bg-white border border-emerald-100 rounded-sm w-full">
                    <p className="text-sm text-zinc-600 mb-1">Your Tracking ID:</p>
                    <div className="flex items-center justify-center gap-2">
                      <p className="font-mono font-bold text-lg text-zinc-900 tracking-wider">{trackingId}</p>
                      <button
                        onClick={handleCopy}
                        className="p-1.5 text-zinc-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-sm transition-colors"
                        title="Copy Tracking ID"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-zinc-500 mt-2">Save this ID to track your request status.</p>
                  </div>
                )}

                <button 
                  onClick={() => {
                    setSubmitStatus('idle');
                    setTrackingId(null);
                  }}
                  className="mt-4 text-emerald-600 font-medium hover:text-emerald-700 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">First Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">Last Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    required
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
                  />
                </div>
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="block text-sm font-medium text-zinc-700">Message <span className="text-red-500">*</span></label>
                    <span className="text-xs text-zinc-500">{formData.message.length}/500 characters</span>
                  </div>
                  <textarea 
                    rows={4} 
                    required
                    maxLength={500}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  ></textarea>
                </div>
                
                {submitStatus === 'error' && (
                  <p className="text-red-500 text-sm">There was an error sending your message. Please try again.</p>
                )}

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-zinc-900 text-white font-semibold py-4 rounded-sm hover:bg-amber-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">Showroom Address</h3>
                    <p className="text-zinc-600 mt-1">R.NO. 1748 Ambedkar Chawl, Dhaniv Baug,<br />Pelhar Road, Tal-Vasai, Nallasopara(E),<br />Palghar-401209</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">Phone</h3>
                    <p className="text-zinc-600 mt-1">+91 9702260091</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">Email</h3>
                    <p className="text-zinc-600 mt-1">marblexpert25@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">Business Hours</h3>
                    <p className="text-zinc-600 mt-1">Mon - Fri: 9:00 AM - 6:00 PM<br />Sat: 10:00 AM - 4:00 PM<br />Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className="w-full h-64 bg-zinc-200 rounded-sm overflow-hidden relative">
              <iframe
                title="Google Maps Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Dhaniv%20Baug,%20Nala%20Sopara,%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
