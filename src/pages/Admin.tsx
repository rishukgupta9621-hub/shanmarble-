import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db, auth } from '../firebase';
import { collection, query, orderBy, onSnapshot, Timestamp, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User, signInWithEmailAndPassword, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { LogIn, LogOut, MessageSquare, Calculator, Clock, User as UserIcon, Mail, Phone, Trash2, AlertCircle, CheckCircle, KeyRound, Smartphone, Copy, Check } from 'lucide-react';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status?: string;
  createdAt: Timestamp | null;
}

interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
  status?: string;
  createdAt: Timestamp | null;
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [activeTab, setActiveTab] = useState<'messages' | 'quotes'>('messages');
  const [error, setError] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{type: 'message' | 'quote', id: string} | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const [loginMethod, setLoginMethod] = useState<'google' | 'phone'>('google');
  const [phoneNumber, setPhoneNumber] = useState('+91 ');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAuthReady || !user) return;

    // Listen to Contact Messages
    const messagesQuery = query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'));
    const unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
      const msgs: ContactMessage[] = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as ContactMessage);
      });
      setMessages(msgs);
      setError(null);
    }, (err) => {
      console.error("Error fetching messages:", err);
      if (err.message.includes("Missing or insufficient permissions")) {
        setError("You do not have permission to view this data. Only authorized admins can access the dashboard.");
      }
    });

    // Listen to Quote Requests
    const quotesQuery = query(collection(db, 'quoteRequests'), orderBy('createdAt', 'desc'));
    const unsubscribeQuotes = onSnapshot(quotesQuery, (snapshot) => {
      const qts: QuoteRequest[] = [];
      snapshot.forEach((doc) => {
        qts.push({ id: doc.id, ...doc.data() } as QuoteRequest);
      });
      setQuotes(qts);
      setError(null);
    }, (err) => {
      console.error("Error fetching quotes:", err);
    });

    return () => {
      unsubscribeMessages();
      unsubscribeQuotes();
    };
  }, [user, isAuthReady]);

  const handleGoogleLogin = async () => {
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error("Google Login failed", err);
      setLoginError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const setupRecaptcha = () => {
    if ((window as any).recaptchaVerifier) {
      try {
        (window as any).recaptchaVerifier.clear();
      } catch (e) {}
      (window as any).recaptchaVerifier = null;
    }
    (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
    });
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      setupRecaptcha();
      const appVerifier = (window as any).recaptchaVerifier;
      
      let formattedPhone = phoneNumber.trim();
      if (!formattedPhone.startsWith('+')) {
        // Automatically add +91 for Indian numbers if they just typed 10 digits
        if (formattedPhone.length === 10) {
          formattedPhone = `+91${formattedPhone}`;
        } else {
          formattedPhone = `+${formattedPhone}`;
        }
      }
      
      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      setConfirmationResult(confirmation);
    } catch (err: any) {
      console.error("OTP Send failed", err);
      setLoginError(err.message || "Failed to send OTP. Ensure phone number includes country code (e.g., +91).");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationResult) return;
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      await confirmationResult.confirm(otp);
    } catch (err: any) {
      console.error("OTP Verification failed", err);
      setLoginError(err.message || "Invalid OTP. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMessages([]);
      setQuotes([]);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    setIsDeleting(true);
    try {
      const collectionName = deleteConfirm.type === 'message' ? 'contactMessages' : 'quoteRequests';
      await deleteDoc(doc(db, collectionName, deleteConfirm.id));
      setDeleteConfirm(null);
    } catch (err) {
      console.error("Error deleting document:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleAccept = async (type: 'message' | 'quote', id: string) => {
    try {
      const collectionName = type === 'message' ? 'contactMessages' : 'quoteRequests';
      await updateDoc(doc(db, collectionName, id), {
        status: 'accepted'
      });
    } catch (err) {
      console.error("Error updating document status:", err);
    }
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const formatDate = (timestamp: Timestamp | null) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate();
    const diffInSeconds = Math.floor((currentTime.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) {
      const mins = Math.floor(diffInSeconds / 60);
      return `${mins} minute${mins > 1 ? 's' : ''} ago`;
    }
    if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    if (diffInSeconds < 172800) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 py-20 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 rounded-sm shadow-sm border border-zinc-100 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <UserIcon className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-zinc-900 mb-2">Admin Dashboard</h1>
          <p className="text-zinc-600 mb-8">Please sign in with your administrator account to access the dashboard.</p>
          
          {loginError && (
            <div className="bg-red-50 text-red-600 p-3 rounded-sm text-sm mb-6 border border-red-100 text-left">
              {loginError}
            </div>
          )}

          <div className="flex space-x-1 bg-zinc-100 p-1 rounded-sm mb-6">
            <button
              onClick={() => setLoginMethod('google')}
              className={`flex-1 py-2 text-sm font-medium rounded-sm transition-colors ${loginMethod === 'google' ? 'bg-white shadow-sm text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              Google
            </button>
            <button
              onClick={() => setLoginMethod('phone')}
              className={`flex-1 py-2 text-sm font-medium rounded-sm transition-colors ${loginMethod === 'phone' ? 'bg-white shadow-sm text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              Phone
            </button>
          </div>

          <div className="space-y-4 text-left">
            <div id="recaptcha-container"></div>
            {loginMethod === 'google' && (
              <>
                <button
                  onClick={handleGoogleLogin}
                  disabled={isLoggingIn}
                  className="w-full bg-white border border-zinc-200 text-zinc-800 font-semibold py-3 rounded-sm hover:bg-zinc-50 transition-colors flex items-center justify-center gap-3 disabled:opacity-70 mt-2 shadow-sm"
                >
                  {isLoggingIn ? 'Signing in...' : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                      </svg>
                      Sign in with Google
                    </>
                  )}
                </button>
                <p className="text-xs text-zinc-500 text-center mt-4">
                  Use your authorized admin Google account to sign in.
                </p>
              </>
            )}

            {loginMethod === 'phone' && (
              <div className="space-y-4">
                {!confirmationResult ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Phone Number</label>
                      <div className="relative">
                        <Smartphone className="w-5 h-5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          required
                          className="w-full pl-10 pr-4 py-2 border border-zinc-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">Include country code (e.g., +91)</p>
                    </div>
                    <button
                      type="submit"
                      disabled={isLoggingIn}
                      className="w-full bg-zinc-900 text-white font-semibold py-2.5 rounded-sm hover:bg-zinc-800 transition-colors disabled:opacity-70 mt-2"
                    >
                      {isLoggingIn ? 'Sending OTP...' : 'Send Verification Code'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 mb-1">Verification Code (OTP)</label>
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-zinc-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-center tracking-widest text-lg"
                        placeholder="123456"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoggingIn}
                      className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-sm hover:bg-emerald-700 transition-colors disabled:opacity-70 mt-2"
                    >
                      {isLoggingIn ? 'Verifying...' : 'Verify & Sign In'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmationResult(null)}
                      className="w-full text-sm text-zinc-500 hover:text-zinc-800 py-2"
                    >
                      Use a different phone number
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">Admin Dashboard</h1>
            <p className="text-zinc-600 mt-1">Manage contact messages and quote requests.</p>
          </div>
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-sm shadow-sm border border-zinc-100">
            <div className="text-sm text-zinc-600 hidden sm:block">
              Signed in as <span className="font-semibold text-zinc-900">{user.email || user.phoneNumber || 'Admin'}</span>
            </div>
            <div className="h-4 w-px bg-zinc-200 hidden sm:block"></div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-zinc-600 hover:text-red-600 transition-colors font-medium text-sm"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {error ? (
          <div className="bg-red-50 text-red-800 p-6 rounded-sm border border-red-200 mb-8">
            <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
            <p>{error}</p>
          </div>
        ) : (
          <>
            <div className="flex space-x-1 bg-zinc-200/50 p-1 rounded-sm mb-8 max-w-md">
              <button
                onClick={() => setActiveTab('messages')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                  activeTab === 'messages' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                Contact Messages ({messages.length})
              </button>
              <button
                onClick={() => setActiveTab('quotes')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                  activeTab === 'quotes' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
                }`}
              >
                <Calculator className="w-4 h-4" />
                Quote Requests ({quotes.length})
              </button>
            </div>

            <div className="space-y-6">
              {activeTab === 'messages' && (
                messages.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-sm border border-zinc-100">
                    <MessageSquare className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                    <p className="text-zinc-500">No contact messages yet.</p>
                  </div>
                ) : (
                  <div className="grid gap-6">
                    {messages.map((msg) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={msg.id} 
                        className="bg-white p-6 rounded-sm shadow-sm border border-zinc-100"
                      >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                          <div className="flex items-center gap-3">
                            <h3 className="text-xl font-semibold text-zinc-900">{msg.name}</h3>
                            {msg.status === 'accepted' ? (
                              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> Accepted
                              </span>
                            ) : (
                              <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                                Pending
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-sm text-zinc-500 bg-zinc-50 px-3 py-1 rounded-full">
                              <Clock className="w-4 h-4" />
                              {formatDate(msg.createdAt)}
                            </div>
                            {msg.status !== 'accepted' && (
                              <button 
                                onClick={() => handleAccept('message', msg.id)}
                                className="text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
                                title="Accept message"
                              >
                                <CheckCircle className="w-4 h-4" /> Accept
                              </button>
                            )}
                            <button 
                              onClick={() => setDeleteConfirm({ type: 'message', id: msg.id })}
                              className="text-zinc-400 hover:text-red-500 transition-colors p-1"
                              title="Delete message"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-zinc-600">
                          <div className="flex items-center gap-1.5 group">
                            <Mail className="w-4 h-4 text-amber-500" />
                            <a href={`mailto:${msg.email}`} className="hover:text-amber-600">{msg.email}</a>
                            <button onClick={() => handleCopy(msg.email, `${msg.id}-email`)} className="text-zinc-400 hover:text-zinc-700 transition-colors p-1" title="Copy email">
                              {copiedId === `${msg.id}-email` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          {msg.phone && (
                            <div className="flex items-center gap-1.5 group">
                              <Phone className="w-4 h-4 text-amber-500" />
                              <a href={`tel:${msg.phone}`} className="hover:text-amber-600">{msg.phone}</a>
                              <button onClick={() => handleCopy(msg.phone, `${msg.id}-phone`)} className="text-zinc-400 hover:text-zinc-700 transition-colors p-1" title="Copy phone number">
                                {copiedId === `${msg.id}-phone` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="bg-zinc-50 p-4 rounded-sm text-zinc-800 whitespace-pre-wrap border border-zinc-100">
                          {msg.message}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )
              )}

              {activeTab === 'quotes' && (
                quotes.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-sm border border-zinc-100">
                    <Calculator className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                    <p className="text-zinc-500">No quote requests yet.</p>
                  </div>
                ) : (
                  <div className="grid gap-6">
                    {quotes.map((quote) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={quote.id} 
                        className="bg-white p-6 rounded-sm shadow-sm border border-zinc-100"
                      >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                          <div>
                            <div className="flex items-center gap-3">
                              <h3 className="text-xl font-semibold text-zinc-900">{quote.name}</h3>
                              {quote.status === 'accepted' ? (
                                <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" /> Accepted
                                </span>
                              ) : (
                                <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                                  Pending
                                </span>
                              )}
                            </div>
                            <span className="inline-block mt-2 bg-zinc-100 text-zinc-800 text-xs font-semibold px-2.5 py-0.5 rounded-sm">
                              {quote.service}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-sm text-zinc-500 bg-zinc-50 px-3 py-1 rounded-full">
                              <Clock className="w-4 h-4" />
                              {formatDate(quote.createdAt)}
                            </div>
                            {quote.status !== 'accepted' && (
                              <button 
                                onClick={() => handleAccept('quote', quote.id)}
                                className="text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
                                title="Accept quote request"
                              >
                                <CheckCircle className="w-4 h-4" /> Accept
                              </button>
                            )}
                            <button 
                              onClick={() => setDeleteConfirm({ type: 'quote', id: quote.id })}
                              className="text-zinc-400 hover:text-red-500 transition-colors p-1"
                              title="Delete quote request"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-zinc-600">
                          <div className="flex items-center gap-1.5 group">
                            <Mail className="w-4 h-4 text-amber-500" />
                            <a href={`mailto:${quote.email}`} className="hover:text-amber-600">{quote.email}</a>
                            <button onClick={() => handleCopy(quote.email, `${quote.id}-email`)} className="text-zinc-400 hover:text-zinc-700 transition-colors p-1" title="Copy email">
                              {copiedId === `${quote.id}-email` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 group">
                            <Phone className="w-4 h-4 text-amber-500" />
                            <a href={`tel:${quote.phone}`} className="hover:text-amber-600">{quote.phone}</a>
                            <button onClick={() => handleCopy(quote.phone, `${quote.id}-phone`)} className="text-zinc-400 hover:text-zinc-700 transition-colors p-1" title="Copy phone number">
                              {copiedId === `${quote.id}-phone` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                        <div className="bg-zinc-50 p-4 rounded-sm text-zinc-800 whitespace-pre-wrap border border-zinc-100">
                          <span className="font-semibold block mb-1 text-zinc-900">Additional Details:</span>
                          {quote.details}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )
              )}
            </div>
          </>
        )}

        {deleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-sm shadow-xl max-w-md w-full p-6"
            >
              <div className="flex items-center gap-3 text-red-600 mb-4">
                <AlertCircle className="w-6 h-6" />
                <h3 className="text-lg font-semibold">Confirm Deletion</h3>
              </div>
              <p className="text-zinc-600 mb-6">
                Are you sure you want to delete this {deleteConfirm.type === 'message' ? 'contact message' : 'quote request'}? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <button 
                  onClick={() => setDeleteConfirm(null)}
                  disabled={isDeleting}
                  className="px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 rounded-sm transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="px-4 py-2 text-sm font-medium bg-red-600 text-white hover:bg-red-700 rounded-sm transition-colors disabled:opacity-70 flex items-center gap-2"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
