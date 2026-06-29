import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import logoCenterImg from '../assets/logo-center.png';

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'customer',
        shopName: '',
        location: '',
        openTime: '09:00 AM',
        closeTime: '10:00 PM'
    });
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setSuccessMsg('');
        setIsLoading(true);

        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            setSuccessMsg('Account created successfully! Redirecting...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Error creating account.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col md:flex-row items-stretch justify-center overflow-x-hidden">
            
            <div style={{ backgroundColor: '#39393A' }} className="w-full md:w-1/2 p-8 flex flex-col justify-between items-center relative z-20 shadow-xl min-h-[350px] md:min-h-screen">
                
                <div className="w-full flex justify-start">
                    <button 
                        onClick={() => navigate('/')}
                        className="group text-xs font-bold text-white flex items-center gap-2 px-4 py-2.5 rounded-full bg-neutral-800 border-2 border-[#FF8552] tracking-wider uppercase transition-all shadow-md hover:bg-[#FF8552] hover:scale-105 active:scale-95 cursor-pointer"
                    >
                        Back to Home
                        
                    </button>
                </div>

                <div className="my-auto text-center">
                    <img src={logoCenterImg} alt="BarberHub Logo" className="mx-auto h-44 md:h-56 object-contain drop-shadow-md" />
                </div>

                <div className="h-10 hidden md:block"></div>
            </div>

            <div className="hidden md:block w-1 bg-neutral-900 z-30" />

            <div className="w-full md:w-1/2 p-6 sm:p-12 lg:p-16 flex items-center justify-center relative z-10 bg-slate-50 max-h-screen overflow-y-auto">
                <style>{`
                    @keyframes slideOutFromLogo {
                        0% { transform: translateX(-40px); opacity: 0; }
                        100% { transform: translateX(0); opacity: 1; }
                    }
                    .animate-slide-out {
                        animation: slideOutFromLogo 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                `}</style>

                <div className="w-full max-w-xl bg-white py-8 px-6 sm:px-10 border border-slate-200 rounded shadow-sm animate-slide-out my-auto">
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Create Your Account</h2>
                        <p className="text-xs text-slate-400 mt-1">Fill out the form below to register.</p>
                    </div>

                    {errorMsg && (
                        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 p-3 rounded text-xs font-medium">
                            {errorMsg}
                        </div>
                    )}
                    {successMsg && (
                        <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded text-xs font-medium">
                            {successMsg}
                        </div>
                    )}

                    <form onSubmit={handleRegisterSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                    placeholder="john@email.com"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Type</label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleInputChange}
                                    className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50 text-slate-700 font-medium"
                                >
                                    <option value="customer">Customer (Book appointments)</option>
                                    <option value="owner">Shop Owner (Manage your business)</option>
                                </select>
                            </div>
                        </div>

                        {formData.role === 'owner' && (
                            <div className="pt-4 border-t border-slate-100 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Shop Name</label>
                                        <input
                                            type="text"
                                            name="shopName"
                                            required={formData.role === 'owner'}
                                            value={formData.shopName}
                                            onChange={handleInputChange}
                                            className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                            placeholder="Barber Shop Name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Shop Address</label>
                                        <input
                                            type="text"
                                            name="location"
                                            required={formData.role === 'owner'}
                                            value={formData.location}
                                            onChange={handleInputChange}
                                            className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                            placeholder="Location details"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Opening Time</label>
                                        <input
                                            type="text"
                                            name="openTime"
                                            required={formData.role === 'owner'}
                                            value={formData.openTime}
                                            onChange={handleInputChange}
                                            className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Closing Time</label>
                                        <input
                                            type="text"
                                            name="closeTime"
                                            required={formData.role === 'owner'}
                                            value={formData.closeTime}
                                            onChange={handleInputChange}
                                            className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{ backgroundColor: '#FF8552' }}
                            className="w-full text-white text-xs font-semibold py-2.5 rounded shadow-xs hover:opacity-95 transition-opacity cursor-pointer disabled:bg-slate-300 mt-2"
                        >
                            {isLoading ? 'Registering...' : 'Register'}
                        </button>
                    </form>

                    <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Already have an account?{' '}
                            <Link to="/login" style={{ color: '#FF8552' }} className="font-semibold hover:underline">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Register;