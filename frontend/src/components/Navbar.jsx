import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import favImg from '../assets/fav.png';

function Navbar({ currentUserName, onOpenProfile, roleLabel }) {
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav style={{ backgroundColor: '#39393A' }} className="text-slate-100 border-b border-neutral-700/50 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">

                    <div className="flex items-center gap-3">
                        <img src={logoImg} alt="BarberHub" className="hidden sm:block h-9 object-contain" />
                        <img src={favImg} alt="BarberHub" className="block sm:hidden h-8 object-contain" />
                        
                        <span className="text-[10px] uppercase tracking-widest bg-neutral-800 text-slate-300 px-2 py-0.5 rounded border border-neutral-700">
                            {roleLabel}
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-5">
                        <span className="text-xs text-slate-300 font-medium">
                            Welcome, <span className="text-white font-semibold">{currentUserName}</span>
                        </span>
                        <button 
                            onClick={onOpenProfile} 
                            className="text-xs text-slate-200 hover:text-white font-medium px-3 py-1.5 rounded transition-colors bg-neutral-800 hover:bg-neutral-700/80 border border-neutral-700 cursor-pointer"
                        >
                            Account Settings
                        </button>
                        <button 
                            onClick={handleLogout} 
                            className="text-xs font-semibold bg-red-950/30 hover:bg-red-900/40 text-red-400 hover:text-red-300 px-3 py-1.5 rounded border border-red-900/50 transition-all cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>

                    <div className="md:hidden">
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-slate-300 hover:text-white focus:outline-none p-1 cursor-pointer"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div style={{ backgroundColor: '#39393A' }} className="md:hidden border-t border-neutral-700/60 px-4 py-3 space-y-3">
                    <div className="text-xs text-slate-300 border-b border-neutral-700/40 pb-2">
                        Active User: <span className="text-white font-semibold">{currentUserName}</span> ({roleLabel})
                    </div>
                    <div className="flex flex-col gap-2">
                        <button 
                            onClick={() => { onOpenProfile(); setIsMobileMenuOpen(false); }}
                            className="w-full text-left text-xs text-slate-200 bg-neutral-800 px-3 py-2 rounded border border-neutral-700 cursor-pointer"
                        >
                            Account Settings
                        </button>
                        <button 
                            onClick={handleLogout}
                            className="w-full text-left text-xs font-semibold bg-red-950/40 text-red-400 px-3 py-2 rounded border border-red-900/50 cursor-pointer"
                        >
                            Logout Account
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;