

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Leaf, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin, Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navigationItems = [
    { name: "Home", path: createPageUrl("Home") },
    { name: "About Us", path: createPageUrl("About") },
    { name: "Programs", path: createPageUrl("Programs") },
    { name: "Impact", path: createPageUrl("Impact") },
    { name: "Get Involved", path: createPageUrl("GetInvolved") },
    { name: "Contact", path: createPageUrl("Contact") },
  ];

  const isActive = (path) => location.pathname === path;

  // Set page title and favicon
  React.useEffect(() => {
    const pageTitles = {
      "Home": "EAGL Livelihood Foundation | A Non-Profit for Nature, Climate & Communities",
      "About": "About Us | EAGL Livelihood Foundation",
      "Programs": "Programs | EAGL Livelihood Foundation",
      "Impact": "Impact | EAGL Livelihood Foundation",
      "GetInvolved": "Get Involved | EAGL Livelihood Foundation",
      "Contact": "Contact | EAGL Livelihood Foundation",
      "Donate": "Donate Now | EAGL Livelihood Foundation",
      "FAQs": "FAQs | EAGL Livelihood Foundation",
      "TermsPrivacy": "Terms & Privacy | EAGL Livelihood Foundation",
      "Volunteer": "Volunteer | EAGL Livelihood Foundation"
    };
    
    document.title = pageTitles[currentPageName] || "EAGL Livelihood Foundation";
    
    // Update favicon
    const favicon = document.querySelector("link[rel*='icon']") || document.createElement('link');
    favicon.type = 'image/png';
    favicon.rel = 'icon';
    favicon.href = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f1e479452527a7a4e86570/e0713679b_1aaacef8e_Screenshot_22-removebg-preview.png';
    document.head.appendChild(favicon);
  }, [currentPageName]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <style>{`
        :root {
          --primary-green: #059669;
          --secondary-teal: #0d9488;
          --accent-blue: #06b6d4;
          --dark-green: #047857;
          --light-mint: #d1fae5;
        }
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        .header-shimmer {
          background: linear-gradient(90deg, 
            rgba(255,255,255,0) 0%, 
            rgba(255,255,255,0.3) 50%, 
            rgba(255,255,255,0) 100%);
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }
        
        /* Ensure header stays fixed at top */
        header {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          z-index: 9999 !important;
        }
      `}</style>

      {/* Enhanced Fixed Header with Gradient Background */}
      <header className="fixed top-0 left-0 right-0 z-[9999] bg-gradient-to-r from-emerald-50/95 via-teal-50/95 to-cyan-50/95 backdrop-blur-3xl border-b-2 border-emerald-300 shadow-2xl">
        {/* Decorative Top Bar with Animation */}
        <div className="h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 relative overflow-hidden">
          <div className="absolute inset-0 header-shimmer"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            {/* Logo with Enhanced Design - Fixed (No Float Animation) */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group relative">
              <div className="relative">
                {/* Animated Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-teal-400/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                
                {/* Logo Container - No Border, No Background */}
                <div className="relative w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-all duration-500">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f1e479452527a7a4e86570/e0713679b_1aaacef8e_Screenshot_22-removebg-preview.png" 
                    alt="EAGL Logo" 
                    className="w-full h-full object-contain drop-shadow-2xl group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-500"
                  />
                </div>
                
                {/* Pulse Ring on Hover */}
                <div className="absolute inset-0 rounded-full border-2 border-emerald-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500"></div>
              </div>
              
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-[#06785b] tracking-tight group-hover:scale-105 transition-transform duration-300 drop-shadow-sm">
                  EAGL LIVELIHOOD
                </div>
              </div>
            </Link>

            {/* Desktop Navigation with Enhanced Style */}
            <nav className="hidden lg:flex items-center gap-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 overflow-hidden group ${
                    isActive(item.path)
                      ? "text-white"
                      : "text-gray-700 hover:text-emerald-700"
                  }`}
                >
                  {isActive(item.path) && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 shadow-xl"></div>
                      <div className="absolute inset-0 header-shimmer"></div>
                    </>
                  )}
                  {!isActive(item.path) && (
                    <div className="absolute inset-0 bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {item.name}
                  </span>
                  {isActive(item.path) && (
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-t-full"></div>
                  )}
                </Link>
              ))}
            </nav>

            {/* Enhanced Donate Button */}
            <div className="hidden lg:flex items-center gap-3">
              <Button 
                asChild
                className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:via-teal-700 hover:to-cyan-700 text-white shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-110 font-bold text-lg px-10 py-7 rounded-2xl border-2 border-white/30 overflow-hidden group"
              >
                <Link to={createPageUrl("Donate")}>
                  <div className="absolute inset-0 header-shimmer"></div>
                  <span className="relative z-10 flex items-center gap-2">
                    <Heart className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
                    Donate Now
                  </span>
                </Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="hover:bg-emerald-50 border-2 border-emerald-200 hover:border-emerald-400 transition-all rounded-xl">
                  <Menu className="w-7 h-7 text-emerald-700" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border-l-4 border-emerald-500">
                <div className="flex flex-col gap-6 mt-8">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg font-bold transition-all px-5 py-4 rounded-xl ${
                        isActive(item.path) 
                          ? "text-white bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg" 
                          : "text-gray-700 hover:text-emerald-700 hover:bg-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Button 
                    asChild
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white mt-4 hover:scale-105 transition-transform shadow-xl font-bold py-7 text-lg"
                  >
                    <Link to={createPageUrl("Donate")} onClick={() => setMobileMenuOpen(false)}>
                      <Heart className="w-6 h-6 mr-2" />
                      Donate Now
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        
        {/* Decorative Bottom Gradient */}
        <div className="h-1 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
      </header>

      {/* Main Content with padding to account for fixed header */}
      <main className="flex-1 pt-28">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white relative overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #10b981 2px, transparent 0)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            {/* Logo and Tagline */}
            <div className="md:col-span-1">
              <Link to={createPageUrl("Home")} className="flex items-center gap-3 mb-4 group">
                <div className="w-12 h-12 bg-transparent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f1e479452527a7a4e86570/e0713679b_1aaacef8e_Screenshot_22-removebg-preview.png" 
                    alt="EAGL Logo" 
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <div className="text-lg font-bold" style={{ color: '#06785b' }}>
                  EAGL LIVELIHOOD
                </div>
              </Link>
              <p className="text-emerald-100 text-sm leading-relaxed">
                Empowering Communities • Restoring Nature • Driving Climate Action
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold mb-4 text-emerald-300 uppercase tracking-wider">QUICK LINKS</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl("Home")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Home</Link></li>
                <li><Link to={createPageUrl("About")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">About Us</Link></li>
                <li><Link to={createPageUrl("Programs")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Programs</Link></li>
                <li><Link to={createPageUrl("GetInvolved")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Get Involved</Link></li>
                <li><Link to={createPageUrl("Donate")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Donate</Link></li>
              </ul>
            </div>

            {/* Explore */}
            <div>
              <h4 className="text-sm font-bold mb-4 text-emerald-300 uppercase tracking-wider">EXPLORE</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl("Impact")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Impact Report</Link></li>
                <li><Link to={createPageUrl("FAQs")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">FAQs</Link></li>
                <li><Link to={createPageUrl("TermsPrivacy")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Terms & Privacy</Link></li>
                <li><Link to={createPageUrl("Volunteer")} className="text-gray-300 hover:text-emerald-300 transition-colors text-sm">Volunteer</Link></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-sm font-bold mb-4 text-emerald-300 uppercase tracking-wider">CONNECT</h4>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-gray-300 text-sm">
                  <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>info@eagllivelihood.org</span>
                </li>
                <li className="flex items-start gap-2 text-gray-300 text-sm">
                  <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Maharashtra, India</span>
                </li>
                <li className="flex items-start gap-2 text-gray-300 text-sm">
                  <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>+91 9876543210</span>
                </li>
              </ul>
              <div className="flex gap-2">
                <a href="#" className="w-9 h-9 bg-slate-700/50 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-slate-700/50 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-slate-700/50 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 bg-slate-700/50 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-slate-700 pt-6 text-center">
            <p className="text-gray-400 text-sm">
              © 2017-2025 EAGL Livelihood Foundation. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

