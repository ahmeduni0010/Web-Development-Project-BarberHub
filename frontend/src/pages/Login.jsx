import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import logoCenterImg from '../assets/logo-center.png';

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errorMsg, setErrorMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setIsLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.role);
            localStorage.setItem('name', res.data.name);
            localStorage.setItem('userId', res.data.userId);

            if (res.data.role === 'owner') {
                navigate('/owner-dashboard');
            } else {
                navigate('/customer-dashboard');
            }
        } catch (err) {
            setErrorMsg(err.response?.data?.message || 'Invalid email or password.');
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

            <div className="w-full md:w-1/2 p-6 sm:p-12 lg:p-20 flex items-center justify-center relative z-10 bg-slate-50">
                <style>{`
                    @keyframes slideOutFromLogo {
                        0% { transform: translateX(-40px); opacity: 0; }
                        100% { transform: translateX(0); opacity: 1; }
                    }
                    .animate-slide-out {
                        animation: slideOutFromLogo 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                `}</style>

                <div className="w-full max-w-md bg-white py-8 px-6 sm:px-10 border border-slate-200 rounded shadow-sm animate-slide-out">
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Login to Your Account</h2>
                        <p className="text-xs text-slate-400 mt-1">Welcome back! Please enter your details below.</p>
                    </div>

                    {errorMsg && (
                        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 p-3 rounded text-xs font-medium">
                            {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1.5 focus:outline-none focus:border-neutral-400 bg-slate-50"
                                placeholder="yourname@email.com"
                            />
                        </div>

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

                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{ backgroundColor: '#FF8552' }}
                            className="w-full text-white text-xs font-semibold py-2.5 rounded shadow-xs hover:opacity-95 transition-opacity cursor-pointer disabled:bg-slate-300 mt-2"
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Don't have an account?{' '}
                            <Link to="/register" style={{ color: '#FF8552' }} className="font-semibold hover:underline">
                                Register here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Login;