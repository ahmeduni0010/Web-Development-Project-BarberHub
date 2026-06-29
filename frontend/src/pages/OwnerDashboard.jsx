import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

function OwnerDashboard() {
    const [ownerName, setOwnerName] = useState(localStorage.getItem('name'));
    const token = localStorage.getItem('token');

    const [appointments, setAppointments] = useState([]);
    const [services, setServices] = useState([]);
    const [newService, setNewService] = useState({ name: '', price: '', timeTaken: '30 mins' });
    const [uiBanner, setUiBanner] = useState({ show: false, msg: '' });
    const [activeTab, setActiveTab] = useState('all');

    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [profileForm, setProfileForm] = useState({ name: '', password: '', shopName: '', location: '', openTime: '', closeTime: '' });

    const apiConfig = { headers: { Authorization: `Bearer ${token}` } };

    useEffect(() => {
        fetchOwnerData();
    }, []);

    const triggerToast = (msg) => {
        setUiBanner({ show: true, msg });
        setTimeout(() => setUiBanner({ show: false, msg: '' }), 4000);
    };

    const fetchOwnerData = async () => {
        try {
            const apptRes = await axios.get('http://localhost:5000/api/owner/appointments', apiConfig);
            setAppointments(apptRes.data);
            
            const base64Url = token.split('.')[1];
            const decoded = JSON.parse(window.atob(base64Url));
            
            const svcRes = await axios.get(`http://localhost:5000/api/services/${decoded.id}`, apiConfig);
            setServices(svcRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const openProfileModal = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/auth/profile', apiConfig);
            setProfileForm({
                name: res.data.name,
                shopName: res.data.shopName || '',
                location: res.data.location || '',
                openTime: res.data.openTime || '09:00 AM',
                closeTime: res.data.closeTime || '10:00 PM',
                password: ''
            });
            setIsProfileModalOpen(true);
        } catch (err) {
            triggerToast("Error loading account profile configurations");
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...profileForm };
            if (!payload.password) delete payload.password;

            const res = await axios.put('http://localhost:5000/api/auth/profile', payload, apiConfig);
            localStorage.setItem('name', res.data.name);
            setOwnerName(res.data.name);
            setIsProfileModalOpen(false);
            triggerToast("Profile configurations updated updated successfully");
            fetchOwnerData();
        } catch (err) {
            triggerToast("Failed to write profile parameters");
        }
    };

    const handleAddService = async (e) => {
        e.preventDefault();
        if (!newService.name || !newService.price) return;
        try {
            await axios.post('http://localhost:5000/api/services', newService, apiConfig);
            triggerToast("Service catalog updated successfully");
            setNewService({ name: '', price: '', timeTaken: '30 mins' });
            fetchOwnerData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleConfirmBooking = async (id, customerId) => {
        try {
            await axios.put(`http://localhost:5000/api/appointments/confirm/${id}`, {}, apiConfig);
            await axios.post('http://localhost:5000/api/reminders/dispatch', {
                customerId,
                message: `Your reservation request has been confirmed by ${ownerName}.`
            }, apiConfig);

            triggerToast("Appointment confirmation logged");
            fetchOwnerData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleCompleteBooking = async (id, customerId, serviceName) => {
        try {
            await axios.put(`http://localhost:5000/api/appointments/complete/${id}`, {}, apiConfig);
            await axios.post('http://localhost:5000/api/reminders/dispatch', {
                customerId,
                message: `Your session for ${serviceName} is now marked complete. Thank you.`
            }, apiConfig);

            triggerToast("Session marked as complete");
            fetchOwnerData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteService = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/services/${id}`, apiConfig);
            triggerToast("Item removed from service list");
            fetchOwnerData();
        } catch (err) {
            console.error(err);
        }
    };

    const filteredAppointments = appointments.filter(appt => {
        const todayStr = new Date().toISOString().split('T')[0];
        if (activeTab === 'all') return true;
        if (activeTab === 'today') return appt.date === todayStr && appt.status !== 'Cancelled';
        return appt.status?.toLowerCase() === activeTab;
    });

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
            {uiBanner.show && (
                <div 
                    style={{ backgroundColor: '#39393A' }} 
                    className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 text-slate-100 border border-neutral-700 px-5 py-3 rounded shadow-lg text-xs tracking-wide whitespace-nowrap text-center animate-fade-in"
                >
                    {uiBanner.msg}
                </div>
            )}

            <Navbar 
                currentUserName={ownerName} 
                onOpenProfile={openProfileModal} 
                roleLabel="Management" 
            />

            {isProfileModalOpen && (
                <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded border border-slate-200 w-full max-w-md p-6 shadow-sm max-h-[90vh] overflow-y-auto">
                        <div className="border-b border-slate-100 pb-3 mb-4">
                            <h3 className="text-sm font-semibold text-slate-900 tracking-tight">Account Settings</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Manage shop profiles and synchronization data settings.</p>
                        </div>
                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Manager Name</label>
                                <input type="text" required value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50" />
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Shop Name</label>
                                <input type="text" required value={profileForm.shopName} onChange={(e) => setProfileForm({ ...profileForm, shopName: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50" />
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Shop Address/Location</label>
                                <input type="text" required value={profileForm.location} onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Open Hours</label>
                                    <input type="text" required value={profileForm.openTime} onChange={(e) => setProfileForm({ ...profileForm, openTime: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Close Hours</label>
                                    <input type="text" required value={profileForm.closeTime} onChange={(e) => setProfileForm({ ...profileForm, closeTime: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Account Password</label>
                                <input type="password" placeholder="Leave blank to retain current key password" value={profileForm.password} onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50 placeholder:text-slate-400" />
                            </div>
                            <div className="flex gap-2 justify-end pt-3 border-t border-slate-100">
                                <button type="button" onClick={() => setIsProfileModalOpen(false)} className="text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 transition-colors cursor-pointer">Cancel</button>
                                <button type="submit" style={{ backgroundColor: '#FF8552' }} className="text-white text-xs font-medium px-4 py-1.5 rounded hover:opacity-90 transition-opacity cursor-pointer">Save Configurations</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded border border-slate-200 shadow-2xs flex flex-col">
                        <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between md:items-center gap-4 shrink-0">
                            <div>
                                <h2 className="text-sm font-semibold text-slate-900 tracking-tight">Client Bookings</h2>
                                <p className="text-[11px] text-slate-400 mt-0.5">Review, verify booking parameters, or complete active sessions.</p>
                            </div>
                            
                            <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded border border-slate-200">
                                {['all', 'today', 'confirmed', 'completed', 'cancelled'].map((tab) => (
                                    <button 
                                        key={tab} 
                                        onClick={() => setActiveTab(tab)} 
                                        style={activeTab === tab ? { color: '#FF8552' } : {}}
                                        className={`text-[11px] px-3 py-1 rounded capitalize transition-all font-medium cursor-pointer ${activeTab === tab ? 'bg-white shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900'}`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="overflow-y-auto divide-y divide-slate-100 max-h-[720px]">
                            {filteredAppointments.length === 0 ? (
                                <div className="text-center py-12 text-slate-400 text-xs italic">
                                    No scheduled parameters match this specified tracking metric.
                                </div>
                            ) : (
                                filteredAppointments.map((appt) => (
                                    <div key={appt._id} className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-slate-50/50 transition-colors">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs font-semibold text-slate-900">{appt.customerName}</span>
                                                <span className={`text-[9px] px-2 py-0.5 font-bold uppercase border rounded tracking-wide ${
                                                    appt.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                    appt.status === 'Confirmed' ? 'bg-orange-50 text-orange-700 border-orange-200' : 
                                                    appt.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                                                }`}
                                                style={appt.status === 'Confirmed' ? { backgroundColor: 'rgba(255, 133, 82, 0.1)', color: '#FF8552', borderColor: 'rgba(255, 133, 82, 0.3)' } : {}}
                                                >
                                                    {appt.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-600 font-medium">{appt.serviceName}</p>
                                            <p className="text-[11px] text-slate-400 font-mono">Date: {appt.date} | Schedule: {appt.timeSlot} | Rate: {appt.price} PKR</p>
                                        </div>
                                        
                                        <div className="flex gap-2 shrink-0">
                                            {appt.status === 'Pending' && (
                                                <button 
                                                    onClick={() => handleConfirmBooking(appt._id, appt.customerId)} 
                                                    style={{ backgroundColor: '#39393A' }}
                                                    className="w-full sm:w-auto hover:opacity-90 text-white text-[11px] font-semibold px-4 py-1.5 rounded transition-opacity cursor-pointer"
                                                >
                                                    Confirm
                                                </button>
                                            )}
                                            {appt.status === 'Confirmed' && (
                                                <button 
                                                    onClick={() => handleCompleteBooking(appt._id, appt.customerId, appt.serviceName)} 
                                                    style={{ backgroundColor: '#FF8552' }}
                                                    className="w-full sm:w-auto hover:opacity-90 text-white text-[11px] font-semibold px-4 py-1.5 rounded transition-opacity flex items-center justify-center gap-1 cursor-pointer"
                                                >
                                                    Mark Done
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-5 rounded border border-slate-200 shadow-2xs">
                        <div className="mb-4">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Configure Services</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Introduce new operational capabilities to your shop.</p>
                        </div>
                        <form onSubmit={handleAddService} className="space-y-3">
                            <input type="text" placeholder="Service Name" required value={newService.name} onChange={(e) => setNewService({ ...newService, name: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 focus:outline-none focus:border-neutral-500 bg-slate-50 placeholder:text-slate-400" />
                            <input type="number" placeholder="Price Matrix (PKR)" required value={newService.price} onChange={(e) => setNewService({ ...newService, price: Number(e.target.value) })} className="w-full text-xs border border-slate-200 rounded p-2.5 focus:outline-none focus:border-neutral-500 bg-slate-50 placeholder:text-slate-400" />
                            <select value={newService.timeTaken} onChange={(e) => setNewService({ ...newService, timeTaken: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 focus:outline-none focus:border-neutral-500 bg-slate-50 text-slate-700">
                                <option value="30 mins">30 Minutes Allocation</option>
                                <option value="45 mins">45 Minutes Allocation</option>
                                <option value="60 mins">1 Hour Allocation</option>
                            </select>
                            <button type="submit" style={{ backgroundColor: '#39393A' }} className="w-full hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded transition-opacity cursor-pointer">
                                Save Service Option
                            </button>
                        </form>
                    </div>

                    <div className="bg-white p-5 rounded border border-slate-200 shadow-2xs">
                        <div className="mb-3">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Menu Configuration</h3>
                        </div>
                        {services.length === 0 ? (
                            <p className="text-[11px] text-slate-400 italic text-center py-4">No structural service menu arrays defined yet.</p>
                        ) : (
                            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                                {services.map((svc) => (
                                    <div key={svc._id} className="p-3 bg-slate-50 border border-slate-200 rounded flex justify-between items-center text-xs">
                                        <div>
                                            <p className="font-semibold text-slate-800">{svc.name}</p>
                                            <p style={{ color: '#FF8552' }} className="text-[10px] font-mono mt-0.5 font-semibold">{svc.price} PKR | {svc.timeTaken}</p>
                                        </div>
                                        <button 
                                            onClick={() => handleDeleteService(svc._id)} 
                                            className="text-slate-400 hover:text-red-600 font-medium px-2 text-base transition-colors cursor-pointer"
                                        >
                                            &times;
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default OwnerDashboard;