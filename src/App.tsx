/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  ShieldCheck, 
  Star, 
  ChevronRight, 
  Gift,
  Menu,
  ShoppingBag,
  User,
  X,
  CreditCard,
  Calendar,
  Lock
} from 'lucide-react';

// --- Types ---
type Step = 'survey' | 'game' | 'form' | 'success' | 'admin_login' | 'admin_dashboard';

// --- Components ---

const Header = ({ onAdminClick }: { onAdminClick: () => void }) => (
  <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 text-gray-600 lg:hidden" />
        <div className="text-2xl font-bold tracking-tighter text-black flex items-center gap-1">
          dyson <span className="text-sm font-normal text-gray-400 mt-1">supersonic™</span>
        </div>
      </div>
      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
        <a href="#" className="hover:text-black transition-colors">Hair Care</a>
        <a href="#" className="hover:text-black transition-colors">Vacuum Cleaners</a>
        <a href="#" className="hover:text-black transition-colors">Air Treatment</a>
        <a href="#" className="hover:text-black transition-colors">Lighting</a>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={onAdminClick} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <User className="w-5 h-5 text-gray-600" />
        </button>
        <ShoppingBag className="w-5 h-5 text-gray-600" />
      </div>
    </div>
  </header>
);

const Footer = ({ onAdminClick }: { onAdminClick: () => void }) => (
  <footer className="bg-gray-100 py-12 px-4 mt-12 border-t border-gray-200">
    <div className="max-w-4xl mx-auto text-center space-y-6">
      <div className="flex justify-center gap-8 text-xs text-gray-500 font-medium uppercase tracking-widest">
        <a href="#" className="hover:underline">Terms & Conditions</a>
        <a href="#" className="hover:underline">Privacy Policy</a>
        <a href="#" className="hover:underline">Contact Us</a>
        <button onClick={onAdminClick} className="hover:underline opacity-50">Admin</button>
      </div>
      <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
        <ShieldCheck className="w-4 h-4" />
        <span>Secure 256 Bit Encrypted Connection</span>
      </div>
      <p className="text-xs text-gray-400">
        © 2026 Dyson Rewards — All rights reserved. Customer Service: 1-877-646-2263
      </p>
      <p className="text-[10px] text-gray-300 max-w-2xl mx-auto leading-relaxed">
        This promotion is not sponsored, endorsed, or administered by Dyson Ltd. All trademarks and logos are the property of their respective owners. Participation requires completion of a survey and a shipping fee may apply.
      </p>
    </div>
  </footer>
);

export default function App() {
  const [step, setStep] = useState<Step>('survey');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isWinning, setIsWinning] = useState(false);
  const [boxes, setBoxes] = useState(Array(9).fill(null));
  const [attempts, setAttempts] = useState(0);
  const [showWinModal, setShowWinModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Admin State
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  const questions = [
    {
      q: "Have you ever used a Dyson product before?",
      options: ["Yes, I love them", "No, but I want to", "I've used similar brands"]
    },
    {
      q: "What is most important to you in a hair dryer?",
      options: ["Drying speed", "Heat protection", "Styling attachments", "Portability"]
    },
    {
      q: "How often do you style your hair?",
      options: ["Daily", "2-3 times a week", "Occasionally", "Rarely"]
    }
  ];

  const handleAnswer = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setStep('game');
    }
  };

  const handleBoxClick = (index: number) => {
    if (boxes[index] !== null || isWinning) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (newAttempts === 1) {
      const newBoxes = [...boxes];
      newBoxes[index] = 'empty';
      setBoxes(newBoxes);
    } else if (newAttempts === 2) {
      const newBoxes = [...boxes];
      newBoxes[index] = 'win';
      setBoxes(newBoxes);
      setIsWinning(true);
      setTimeout(() => setShowWinModal(true), 800);
    }
  };

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (adminEmail === '565218@qq.com' && adminPassword === '565218@qq.com') {
      setStep('admin_dashboard');
      setAdminError('');
    } else {
      setAdminError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Header onAdminClick={() => setStep('admin_login')} />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {step === 'survey' && (
            <motion.div
              key="survey"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-2 text-fuchsia-600 font-bold text-sm uppercase tracking-widest mb-4">
                  <Star className="w-4 h-4 fill-current" />
                  Exclusive Reward
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                  Congratulations! You've been selected to participate in our <span className="text-fuchsia-600">Dyson Supersonic™</span> giveaway.
                </h1>
                <p className="text-gray-600 mb-8 text-lg">
                  Answer 3 quick questions to check your eligibility for a free Dyson Supersonic™ Hair Dryer.
                </p>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold text-gray-400 mb-2">
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-fuchsia-600 h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                  
                  <div className="pt-6">
                    <h2 className="text-xl font-bold mb-6">{questions[currentQuestion].q}</h2>
                    <div className="grid gap-3">
                      {questions[currentQuestion].options.map((option, i) => (
                        <button
                          key={i}
                          onClick={handleAnswer}
                          className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-fuchsia-600 hover:bg-fuchsia-50 transition-all group flex items-center justify-between"
                        >
                          <span className="font-medium">{option}</span>
                          <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-fuchsia-600 transition-colors" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-6 flex items-center justify-center gap-8 border-t border-gray-100">
                <div className="flex flex-col items-center gap-1">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Verified</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Package className="w-6 h-6 text-blue-500" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase">In Stock</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-6 h-6 text-orange-500" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Fast Shipping</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <h2 className="text-3xl font-extrabold mb-4">Check your luck!</h2>
              <p className="text-gray-600 mb-8">Select a gift box to see if you've won. You have 3 attempts.</p>
              
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                {boxes.map((box, i) => (
                  <motion.button
                    key={i}
                    whileHover={!isWinning ? { scale: 1.05 } : {}}
                    whileTap={!isWinning ? { scale: 0.95 } : {}}
                    onClick={() => handleBoxClick(i)}
                    className={`aspect-square rounded-2xl flex items-center justify-center relative overflow-hidden transition-colors ${
                      box === 'empty' ? 'bg-gray-200' : 
                      box === 'win' ? 'bg-fuchsia-100 border-4 border-fuchsia-600' : 
                      'bg-white shadow-lg'
                    }`}
                  >
                    {box === null && <Gift className="w-10 h-10 text-fuchsia-600" />}
                    {box === 'empty' && <X className="w-10 h-10 text-gray-400" />}
                    {box === 'win' && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex flex-col items-center"
                      >
                        <CheckCircle2 className="w-12 h-12 text-fuchsia-600" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>

              {attempts === 1 && !isWinning && (
                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="mt-6 text-red-500 font-bold"
                >
                  Not this time! Try again. (2 attempts left)
                </motion.p>
              )}
            </motion.div>
          )}

          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-fuchsia-100 rounded-2xl flex items-center justify-center">
                    <Truck className="w-8 h-8 text-fuchsia-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold">Delivery Address</h2>
                    <p className="text-gray-500 text-sm">Please enter your details to receive your reward.</p>
                  </div>
                </div>

                <form className="space-y-6" onSubmit={(e) => { 
                  e.preventDefault(); 
                  setIsSubmitting(true);
                  setTimeout(() => {
                    setIsSubmitting(false);
                    setStep('success'); 
                  }, 1500);
                }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">First Name</label>
                      <input required type="text" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Last Name</label>
                      <input required type="text" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Street Address</label>
                    <input required type="text" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">City</label>
                      <input required type="text" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">State</label>
                      <input required type="text" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                    </div>
                    <div className="col-span-2 md:col-span-1 space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Zip Code</label>
                      <input required type="text" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                    <input required type="email" className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" />
                  </div>

                  <div className="pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-2 mb-6">
                      <CreditCard className="w-5 h-5 text-fuchsia-600" />
                      <h3 className="font-bold text-lg">Payment Information</h3>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Card Number</label>
                        <div className="relative">
                          <input 
                            required 
                            type="text" 
                            maxLength={19}
                            className="w-full p-4 pl-12 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" 
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, '');
                              const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                              e.target.value = formatted;
                            }}
                          />
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Expiry Date</label>
                          <div className="relative">
                            <input 
                              required 
                              type="text" 
                              maxLength={5}
                              className="w-full p-4 pl-12 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" 
                              onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '');
                                if (value.length >= 2) {
                                  e.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
                                } else {
                                  e.target.value = value;
                                }
                              }}
                            />
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">CVV</label>
                          <div className="relative">
                            <input 
                              required 
                              type="text" 
                              maxLength={3}
                              className="w-full p-4 pl-12 bg-gray-50 border-2 border-transparent focus:border-fuchsia-600 focus:bg-white rounded-xl outline-none transition-all" 
                              onChange={(e) => {
                                e.target.value = e.target.value.replace(/\D/g, '');
                              }}
                            />
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-fuchsia-200 transition-all transform hover:-translate-y-1 active:scale-95 text-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        Processing...
                      </>
                    ) : 'Claim My Reward'}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-xl p-12 text-center border-t-4 border-red-500"
            >
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <X className="w-12 h-12 text-red-600" />
              </div>
              <h2 className="text-4xl font-extrabold mb-4 text-red-600">Transaction Failed</h2>
              <p className="text-gray-600 mb-8 text-lg">
                We're sorry, but your transaction could not be processed at this time. Please check your payment details and try again, or use a different card.
              </p>
              <button 
                onClick={() => setStep('form')}
                className="bg-gray-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-black transition-all"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {step === 'admin_login' && (
            <motion.div
              key="admin_login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto"
            >
              <h2 className="text-2xl font-extrabold mb-6 text-center">Admin Back-office</h2>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Account</label>
                  <input 
                    required 
                    type="text" 
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-black rounded-xl outline-none" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Password</label>
                  <input 
                    required 
                    type="password" 
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-black rounded-xl outline-none" 
                  />
                </div>
                {adminError && <p className="text-red-500 text-sm font-bold">{adminError}</p>}
                <button 
                  type="submit"
                  className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-900 transition-all"
                >
                  Login
                </button>
                <button 
                  type="button"
                  onClick={() => setStep('survey')}
                  className="w-full text-gray-400 text-sm font-bold hover:text-black transition-all"
                >
                  Back to Home
                </button>
              </form>
            </motion.div>
          )}

          {step === 'admin_dashboard' && (
            <motion.div
              key="admin_dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-900 text-white">
                <h2 className="text-xl font-bold">Admin Dashboard</h2>
                <button onClick={() => setStep('survey')} className="text-sm opacity-70 hover:opacity-100">Logout</button>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="bg-fuchsia-50 p-6 rounded-2xl border border-fuchsia-100">
                    <p className="text-xs font-bold text-fuchsia-600 uppercase mb-1">Total Leads</p>
                    <p className="text-3xl font-black">1,284</p>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Conversion Rate</p>
                    <p className="text-3xl font-black">12.4%</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                    <p className="text-xs font-bold text-green-600 uppercase mb-1">Prizes Claimed</p>
                    <p className="text-3xl font-black">156</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs font-bold text-gray-400 uppercase border-b border-gray-100">
                        <th className="pb-4">Name</th>
                        <th className="pb-4">Email</th>
                        <th className="pb-4">Location</th>
                        <th className="pb-4">Date</th>
                        <th className="pb-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {[
                        { name: "John Doe", email: "john@example.com", loc: "New York, NY", date: "2026-04-09", status: "Shipped" },
                        { name: "Sarah Smith", email: "sarah.s@gmail.com", loc: "Los Angeles, CA", date: "2026-04-08", status: "Processing" },
                        { name: "Mike Johnson", email: "mj@outlook.com", loc: "Chicago, IL", date: "2026-04-08", status: "Processing" },
                        { name: "Emily Brown", email: "emily.b@me.com", loc: "Miami, FL", date: "2026-04-07", status: "Delivered" },
                      ].map((lead, i) => (
                        <tr key={i} className="border-b border-gray-50 last:border-0">
                          <td className="py-4 font-bold">{lead.name}</td>
                          <td className="py-4 text-gray-500">{lead.email}</td>
                          <td className="py-4 text-gray-500">{lead.loc}</td>
                          <td className="py-4 text-gray-500">{lead.date}</td>
                          <td className="py-4">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                              lead.status === 'Shipped' ? 'bg-blue-100 text-blue-600' :
                              lead.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                              'bg-orange-100 text-orange-600'
                            }`}>
                              {lead.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Win Modal */}
      <AnimatePresence>
        {showWinModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => { setShowWinModal(false); setStep('form'); }}
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="relative bg-white rounded-[40px] shadow-2xl overflow-hidden max-w-lg w-full"
            >
              <div className="bg-fuchsia-600 p-12 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                  <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,white_0%,transparent_70%)]" />
                </div>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Gift className="w-20 h-20 mx-auto mb-6" />
                </motion.div>
                <h2 className="text-4xl font-black mb-2">YOU WON!</h2>
                <p className="text-fuchsia-100 font-medium">Dyson Supersonic™ Hair Dryer</p>
              </div>
              <div className="p-10 text-center">
                <div className="flex justify-center mb-8">
                  <img 
                    src="https://picsum.photos/seed/dyson/400/400" 
                    alt="Dyson Supersonic" 
                    className="w-48 h-48 object-contain rounded-2xl shadow-inner"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Congratulations! You have been selected as one of our lucky winners. Claim your prize now before it's gone!
                </p>
                <button
                  onClick={() => { setShowWinModal(false); setStep('form'); }}
                  className="w-full bg-black text-white font-bold py-5 rounded-2xl hover:bg-gray-900 transition-all text-xl"
                >
                  Claim My Prize
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer onAdminClick={() => setStep('admin_login')} />
    </div>
  );
}
