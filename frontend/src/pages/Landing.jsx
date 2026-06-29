import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';

function LandingPage() {
  const navigate = useNavigate();
  
  // Modal Popup States
  const [activeModal, setActiveModal] = useState(null); // 'privacy' | 'terms' | null

  const platformFeatures = [
    {
      name: "Client Appointment Scheduling",
      desc: "Intuitive self-service calendar mapping for customers. Select local shops, verify real-time available timeframes, view service bundles, and calculate exact pricing transparently before committing parameters.",
      highlight: "User Interface Suite",
      metric: "Zero Friction"
    },
    {
      name: "Owner Dashboard Control Tower",
      desc: "Comprehensive business management system for barbershop owners. Dynamically provision available operational days, handle service pricing catalogs, and supervise incoming queues with one-click reservation tracking.",
      highlight: "Management Control",
      metric: "Real-time Sync"
    },
    {
      name: "Smart Time-Slot Dividing Engine",
      desc: "An automated calendar blocking mechanic that safely reserves sequential timeline chunks matching chosen service lengths, mitigating overlapping resource allocation bugs entirely.",
      highlight: "Algorithmic Precision",
      metric: "Dynamic Blocking"
    },
    {
      name: "Database Reminder Notifications",
      desc: "Automated persistent alerting framework. Dispatches previous-day confirmations directly onto the user's dashboard notifications terminal to keep scheduling attendance highly optimized.",
      highlight: "Retention Infrastructure",
      metric: "Instant Dispatch"
    }
  ];

  const reviewsList = [
    {
      name: "Salman Raza",
      role: "Shop Owner, Scissors & Co.",
      comment: "Managing slots manually or over phone calls used to be chaotic for my team. With BarberHub's owner dashboard, our schedule is streamlined, cancellations are automatically tracked, and client turnaround has increased by 40%.",
      rating: 5
    },
    {
      name: "Zain Malik",
      role: "Regular Customer",
      comment: "I love how easy it is to look up my local barber, pick a combination of a skin fade and beard lining, and instantly secure a 1-hour block. No more sitting on benches waiting for my turn.",
      rating: 5
    },
    {
      name: "Faris Ahmed",
      role: "Corporate Client",
      comment: "My calendar is packed, so strict timing is essential. The real-time slot checking engine guarantees that when I show up for my appointment, the chair is empty and ready for me. Absolute precision setup.",
      rating: 5
    }
  ];

  const closeModal = () => setActiveModal(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#FF8552] selection:text-white flex flex-col">
      <header style={{ backgroundColor: '#39393A' }} className="text-white sticky top-0 z-50 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <img src={logoImg} alt="BarberHub Branding Asset" className="h-9 object-contain" />
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-xs text-slate-300 hover:text-white font-medium px-3 py-2 transition-colors">
              Sign In
            </Link>
            <button 
              onClick={() => navigate('/register')} 
              style={{ backgroundColor: '#FF8552' }} 
              className="text-xs text-white font-semibold px-4 py-2 rounded-sm shadow-xs transition-all active:scale-[0.98] hover:opacity-90 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-28 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 border border-slate-200 bg-white rounded px-2.5 py-1 text-[10px] uppercase tracking-widest font-bold text-slate-400">
                <span style={{ backgroundColor: '#FF8552' }} className="w-1.5 h-1.5 rounded-full"></span> 
                Premium Streamlined Scheduling
              </div>
              <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-slate-900 leading-[1.15]">
                Barber management, <br />
                <span className="font-semibold">redefined for precision.</span>
              </h1>
              <p className="text-sm text-slate-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                A high-end minimalist suite for premium hair salons and barber shops. Coordinate slots, eliminate queue overhead, and optimize client throughput.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
                <button 
                  onClick={() => navigate('/register')} 
                  style={{ backgroundColor: '#FF8552' }} 
                  className="text-xs text-white font-semibold px-6 py-3 rounded-sm shadow-sm transition-all hover:shadow-md hover:opacity-95 active:scale-[0.99] cursor-pointer"
                >
                  Register Your Shop
                </button>
                <button 
                  onClick={() => navigate('/login')} 
                  className="text-xs text-slate-700 bg-white border border-slate-200 font-semibold px-6 py-3 rounded-sm shadow-2xs transition-all hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                >
                  Book An Appointment
                </button>
              </div>
            </div>

            <div className="relative mx-auto lg:ml-auto w-full max-w-md lg:max-w-none aspect-square sm:aspect-4/3 lg:aspect-square bg-neutral-100 rounded border border-slate-200/60 p-4 shadow-xl flex items-center justify-center group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-transparent pointer-events-none z-10" />
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80" 
                alt="Premium Clean Grooming Station Layout" 
                className="w-full h-full object-cover rounded shadow-inner grayscale contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105" 
              />
            </div>
          </div>
        </section>

        <section id="services" className="bg-white py-24 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <div className="text-[10px] uppercase font-bold tracking-widest text-[#FF8552]">
                System Architecture Utilities
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Core Platform Capabilities
              </h2>
              <p className="text-xs text-slate-400 max-w-xl mx-auto">
                Explore the functional features designed to streamline scheduling parameters and synchronize multi-user dashboard states seamlessly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {platformFeatures.map((feature, idx) => (
                <div 
                  key={idx}
                  className="group relative p-6 bg-slate-50 hover:bg-white rounded-xl border border-slate-200/60 hover:border-[#FF8552]/40 transition-all duration-300 shadow-2xs hover:shadow-lg flex flex-col justify-between overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF8552] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div>
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <h3 className="font-medium text-slate-800 text-base group-hover:text-slate-950 transition-colors">
                        {feature.name}
                      </h3>
                      <span className="text-[10px] uppercase font-bold text-[#FF8552] whitespace-nowrap bg-[#FF8552]/5 px-2.5 py-1 rounded tracking-wider">
                        {feature.metric}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed mb-6">
                      {feature.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200/50 pt-4 mt-auto">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      {feature.highlight}
                    </span>
                    <span className="text-[11px] text-[#FF8552] font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore Framework
                      <svg className="w-3 h-3 transform translate-x-0 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-slate-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <div className="text-[10px] uppercase font-bold tracking-widest text-[#FF8552]">
                Ecosystem Feedback Logs
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Trusted by Owners & Clients
              </h2>
              <p className="text-xs text-slate-400 max-w-xl mx-auto">
                Read how our platform solves scheduling frictions for both local shop owners and system customers alike.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviewsList.map((review, idx) => (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 text-[#FF8552]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed italic mb-6">
                      "{review.comment}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div style={{ backgroundColor: '#39393A' }} className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">
                      {review.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 truncate">
                        {review.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-medium">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer style={{ backgroundColor: '#39393A' }} className="text-slate-400 text-[11px] py-6 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>&copy; {new Date().getFullYear()} BarberHub Inc. All rights reserved.</span>
          <div className="flex gap-4">
            <span onClick={() => setActiveModal('privacy')} className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span onClick={() => setActiveModal('terms')} className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </footer>

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-xs">
          <div className="bg-white text-slate-900 rounded border border-slate-200 w-full max-w-lg p-6 shadow-xl flex flex-col max-h-[80vh]">
            
            <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900">
                  {activeModal === 'privacy' ? 'Privacy Policy Agreement' : 'Terms of Service Parameters'}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">BarberHub Core System Framework Directives.</p>
              </div>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-900 text-lg font-bold px-1 transition-colors cursor-pointer">&times;</button>
            </div>

            <div className="overflow-y-auto text-xs text-slate-600 space-y-3 pr-1 leading-relaxed">
              {activeModal === 'privacy' ? (
                <>
                  <p className="font-semibold text-slate-800">1. Data Storage Parameters</p>
                  <p>BarberHub logs registration credentials, full names, password structures, and active reservation slots securely to coordinate timelines and dashboard interfaces seamlessly.</p>
                  <p className="font-semibold text-slate-800">2. Token Security Layers</p>
                  <p>Session authentication properties are handled via localized state management parameters and strict server headers to prevent unauthorized access to administrative or client routing states.</p>
                  <p className="font-semibold text-slate-800">3. Notification Dispatches</p>
                  <p>Your shop details and appointment activity metrics are exclusively routed within internal server queues to output system reminders and tracking updates accurately.</p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-slate-800">1. Slot Reservation Directives</p>
                  <p>Users must register true calendar credentials. Attempting to artificially reserve overlapping sequential blocks to deny services to alternative system clients is explicitly prohibited.</p>
                  <p className="font-semibold text-slate-800">2. Same-Day Cancellation Fine Controls</p>
                  <p>In accordance with shop policies, submitting a cancellation request on the exact current calendar execution date will enforce a systematic 50 PKR fine parameter restriction onto your client dashboard.</p>
                  <p className="font-semibold text-slate-800">3. Platform Limitations</p>
                  <p>BarberHub reserves absolute rights to clean or purge completed/cancelled notification data arrays periodically to optimize real-time performance speeds.</p>
                </>
              )}
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100 mt-4">
              <button 
                onClick={closeModal}
                style={{ backgroundColor: '#39393A' }}
                className="text-white text-xs font-medium px-4 py-1.5 rounded hover:opacity-90 transition-opacity cursor-pointer"
              >
                Acknowledge
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default LandingPage;