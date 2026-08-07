"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Reserve() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    partySize: "2",
    name: "",
    email: "",
    phone: "",
    requests: ""
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/reserve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStep(3);
      } else {
        console.error('Failed to submit reservation');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const renderCalendar = () => {
    const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const dates = Array.from({ length: 30 }, (_, i) => i + 1);
    
    return (
      <div className="mb-12">
        <label className="block text-brand-brass font-serif tracking-widest uppercase mb-6 text-center">Select Date</label>
        <div className="bg-brand-black border border-brand-brass/30 p-8">
          <div className="flex justify-between items-center mb-8">
            <button type="button" className="text-brand-brass hover:text-brand-cream text-xl transition-colors">&lt;</button>
            <span className="text-brand-cream font-serif tracking-widest uppercase text-lg">September 2026</span>
            <button type="button" className="text-brand-brass hover:text-brand-cream text-xl transition-colors">&gt;</button>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center mb-4">
            {days.map(day => (
              <div key={day} className="text-brand-brass/60 text-xs tracking-widest uppercase">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2 text-center">
            {/* Empty slots for start of month - assume Sept 1 starts on Tuesday */}
            <div className="p-3"></div>
            <div className="p-3"></div>
            {dates.map(date => {
              const dateStr = `2026-09-${date.toString().padStart(2, '0')}`;
              const isSelected = formData.date === dateStr;
              // Mondays are closed (Sept 7, 14, 21, 28)
              const isMonday = (date + 1) % 7 === 1; 
              
              return (
                <button
                  key={date}
                  type="button"
                  disabled={isMonday}
                  onClick={() => setFormData({...formData, date: dateStr})}
                  className={`p-3 transition-colors text-sm font-light ${
                    isMonday ? "text-brand-cream/20 cursor-not-allowed" :
                    isSelected ? "bg-brand-brass text-brand-black" : 
                    "text-brand-cream hover:bg-brand-brass/20"
                  }`}
                >
                  {date}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 bg-brand-black flex flex-col pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-serif text-brand-cream mb-12 text-center tracking-widest uppercase">
          Reservations
        </h1>
        
        <div className="w-[1px] h-16 bg-brand-brass/30 mx-auto mb-16"></div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {renderCalendar()}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div>
                <label className="block text-brand-brass font-serif tracking-widest uppercase mb-6">Seating Time</label>
                <div className="grid grid-cols-2 gap-4">
                  {["5:30 PM", "8:30 PM"].map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setFormData({...formData, time})}
                      className={`border p-4 tracking-widest text-sm transition-colors ${
                        formData.time === time 
                          ? "border-brand-brass bg-brand-brass text-brand-black" 
                          : "border-brand-brass/30 text-brand-cream hover:border-brand-brass"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-brand-brass font-serif tracking-widest uppercase mb-6">Party Size</label>
                <div className="relative">
                  <select 
                    value={formData.partySize}
                    onChange={(e) => setFormData({...formData, partySize: e.target.value})}
                    className="w-full bg-brand-black border border-brand-brass/30 text-brand-cream p-4 focus:outline-none focus:border-brand-brass appearance-none text-sm tracking-widest transition-colors cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-brand-brass">
                    ▼
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button 
                onClick={handleNext}
                disabled={!formData.date || !formData.time}
                className="inline-block border border-brand-brass text-brand-brass px-12 py-4 tracking-widest uppercase hover:bg-brand-brass hover:text-brand-black transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-brand-brass"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.form 
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mb-12">
              <div>
                <label className="block text-brand-brass font-serif tracking-widest uppercase mb-4 text-xs">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-b border-brand-brass/30 text-brand-cream py-2 focus:outline-none focus:border-brand-brass transition-colors font-light"
                />
              </div>
              <div>
                <label className="block text-brand-brass font-serif tracking-widest uppercase mb-4 text-xs">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-transparent border-b border-brand-brass/30 text-brand-cream py-2 focus:outline-none focus:border-brand-brass transition-colors font-light"
                />
              </div>
              <div>
                <label className="block text-brand-brass font-serif tracking-widest uppercase mb-4 text-xs">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-transparent border-b border-brand-brass/30 text-brand-cream py-2 focus:outline-none focus:border-brand-brass transition-colors font-light"
                />
              </div>
              <div>
                <label className="block text-brand-brass font-serif tracking-widest uppercase mb-4 text-xs">Allergies / Special Requests</label>
                <input 
                  type="text" 
                  value={formData.requests}
                  onChange={e => setFormData({...formData, requests: e.target.value})}
                  placeholder="Optional"
                  className="w-full bg-transparent border-b border-brand-brass/30 text-brand-cream py-2 focus:outline-none focus:border-brand-brass transition-colors font-light placeholder:text-brand-cream/20"
                />
              </div>
            </div>

            <div className="bg-brand-brass/5 border border-brand-brass/20 p-8 mb-16 text-center text-brand-cream/80 text-sm font-light">
              <p className="leading-loose">
                You are requesting a reservation for <strong className="text-brand-cream">{formData.partySize} {Number(formData.partySize) === 1 ? 'guest' : 'guests'}</strong> on <strong className="text-brand-cream">{formData.date}</strong> at <strong className="text-brand-cream">{formData.time}</strong>.
              </p>
            </div>

            <div className="flex justify-between items-center">
              <button 
                type="button"
                onClick={handleBack}
                className="text-brand-cream/60 hover:text-brand-brass tracking-widest uppercase text-xs transition-colors"
              >
                Go Back
              </button>
              <button 
                type="submit"
                className="inline-block border border-brand-brass text-brand-brass px-10 py-4 tracking-widest uppercase hover:bg-brand-brass hover:text-brand-black transition-all duration-500"
              >
                Submit Request
              </button>
            </div>
          </motion.form>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mt-8"
          >
            <div className="w-20 h-20 border border-brand-brass rounded-full flex items-center justify-center mx-auto mb-10">
              <span className="text-brand-brass text-3xl font-light">✓</span>
            </div>
            <h2 className="text-3xl font-serif text-brand-cream mb-6 tracking-widest uppercase">Request Received</h2>
            <p className="text-brand-cream/80 leading-loose font-light text-lg mb-12 max-w-lg mx-auto">
              Thank you, {formData.name}. We have received your reservation request for {formData.date} at {formData.time}. Our team will contact you shortly to confirm your seats.
            </p>
            <Link 
              href="/"
              className="text-brand-brass tracking-widest uppercase text-sm hover:text-brand-cream transition-colors border-b border-brand-brass pb-1 hover:border-brand-cream"
            >
              Return to Home
            </Link>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
