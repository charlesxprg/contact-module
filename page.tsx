"use client";

import Link from 'next/link';
// I imported the new icons here: Send, User, AtSign, HelpCircle, MessageSquare
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Send, User, AtSign, HelpCircle, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! Ready to connect this to your database.");
  };

  const handleLoginClick = () => {
    alert("Opening the Login modal or navigating to /login...");
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F4EBD8]">
      
      {/* Header here (checked 2) */}
      <header className="bg-[#3C2E24] text-[#F4EBD8] px-8 py-5 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-wide hover:opacity-80 transition">
          Pando
        </Link>
        <nav className="hidden md:flex gap-8 font-semibold text-sm">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <Link href="/product" className="hover:text-white transition">Product</Link>
          <Link href="/about" className="hover:text-white transition">About</Link>
          <Link href="/contact" className="hover:text-white transition">Contact</Link>
        </nav>
        <button 
          onClick={handleLoginClick}
          className="border border-[#F4EBD8] rounded-full px-6 py-1.5 font-semibold text-sm hover:bg-[#F4EBD8] hover:text-[#3C2E24] transition"
        >
          Login
        </button>
      </header>

      {/* Main content on the module (1) */}
      <main className="flex-grow px-4 py-16 flex flex-col items-center">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#3C2E24] mb-3">Get in Touch</h1>
          <p className="text-[#6D5D51] text-sm md:text-base">
            We'd love to hear from you. Send us a message or<br className="hidden md:block"/> visit our store.
          </p>
        </div>

        {/* Container */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Contact Form Section (updated) */}
          <div className="bg-white rounded-[2rem] p-8 md:col-span-3 shadow-sm">
            <form onSubmit={handleSendMessage} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#3C2E24] mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#BBAA99]" size={18} />
                    <input 
                      type="text" 
                      placeholder="Juan Dela Cruz" 
                      required
                      className="w-full bg-[#F9F9F9] rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3C2E24] text-sm text-gray-700" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#3C2E24] mb-2">Email Address</label>
                  <div className="relative">
                    <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-[#BBAA99]" size={18} />
                    <input 
                      type="email" 
                      placeholder="jdelacruz@example.com" 
                      required
                      className="w-full bg-[#F9F9F9] rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3C2E24] text-sm text-gray-700" 
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#3C2E24] mb-2">Subject</label>
                <div className="relative">
                  <HelpCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-[#BBAA99]" size={18} />
                  <input 
                    type="text" 
                    placeholder="General Inquiry" 
                    required
                    className="w-full bg-[#F9F9F9] rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3C2E24] text-sm text-gray-700" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#3C2E24] mb-2">Message</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 text-[#BBAA99]" size={18} />
                  <textarea 
                    placeholder="How can we help you? Please send us a message!" 
                    rows={4} 
                    required
                    className="w-full bg-[#F9F9F9] rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3C2E24] text-sm text-gray-700 resize-none"
                  ></textarea>
                </div>
              </div>
              <button 
                type="submit" 
                className="group w-full bg-[#3C2E24] text-[#F4EBD8] font-bold rounded-xl py-4 hover:bg-[#2C211A] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Store infos 1 */}
          <div className="bg-[#3C2E24] rounded-[2rem] p-8 text-[#F4EBD8] md:col-span-2">
            <h3 className="text-xl font-bold mb-8">Store Information</h3>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-[#524135] p-2 rounded-full shrink-0 mt-1">
                  <MapPin size={18} className="text-[#D8C7B3]" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-[15px]">Address</div>
                  <div className="text-sm text-[#BBAA99] leading-relaxed">
                    Pando Shoe Store<br/>
                    Batangas St, Marikina City<br/>
                    Philippines
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="bg-[#524135] p-2 rounded-full shrink-0">
                  <Phone size={18} className="text-[#D8C7B3]" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-[15px]">Phone</div>
                  <div className="text-sm text-[#BBAA99]">+63 912 345 6789</div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-[#524135] p-2 rounded-full shrink-0">
                  <Mail size={18} className="text-[#D8C7B3]" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-[15px]">Email</div>
                  <a href="mailto:hello@pandoshoes.ph" className="text-sm text-[#BBAA99] hover:text-white transition">
                    hello@pandoshoes.ph
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-[#524135] p-2 rounded-full shrink-0">
                  <Clock size={18} className="text-[#D8C7B3]" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-[15px]">Store Hours</div>
                  <div className="text-sm text-[#BBAA99]">
                    Mon - Sat: 9:00 AM - 6:00 PM<br/>
                    Sunday: Closed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#3C2E24] pt-16 pb-8 flex flex-col items-center">
        <h2 className="text-[#F4EBD8] text-2xl font-bold mb-8">Where to?</h2>
        <div className="flex gap-8 text-[#BBAA99] font-semibold text-sm mb-16">
          <Link href="/shop" className="hover:text-white transition">Shop</Link>
          <Link href="/collection" className="hover:text-white transition">Collection</Link>
          <Link href="/location" className="hover:text-white transition">Location</Link>
          <Link href="/support" className="hover:text-white transition">Support</Link>
        </div>
        
        <div className="w-full max-w-6xl border-t border-[#524135] pt-8 px-8 flex flex-col md:flex-row justify-between items-center text-[#BBAA99] text-xs">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>Batangas St Marikina City</p>
            <p className="font-bold text-[#F4EBD8]">Local Devs</p>
          </div>
          
          <button onClick={scrollToTop} className="hover:text-white transition mb-4 md:mb-0 font-semibold">
            Back to Top
          </button>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Facebook size={18} className="hover:text-white transition" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter size={18} className="hover:text-white transition" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Instagram size={18} className="hover:text-white transition" />
              </a>
            </div>
            <p>© 2025 Pando Shoecraft — All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}