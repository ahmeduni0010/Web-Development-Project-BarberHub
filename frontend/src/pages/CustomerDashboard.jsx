import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

function CustomerDashboard() {
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState(localStorage.getItem('name'));
  const token = localStorage.getItem('token');
  const [shops, setShops] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedShop, setSelectedShop] = useState(null);
  const [services, setServices] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [bookingDate, setBookingDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [reservedSlots, setReservedSlots] = useState([]);
  const [checkoutDetails, setCheckoutDetails] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [uiBanner, setUiBanner] = useState({ show: false, msg: '', type: 'success' });

  // Profile Editing States
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', password: '' });
  const [pendingFine, setPendingFine] = useState(
    Number(localStorage.getItem(`fine_${customerName}`)) || 0
  );

  const masterSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
    "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
    "09:00 PM", "10:00 PM"
  ];

  const apiConfig = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    fetchDashboardData();
    fetchCustomerAppointments();
  }, []);

  const triggerToast = (msg, type = 'success') => {
    setUiBanner({ show: true, msg, type });
    setTimeout(() => setUiBanner({ show: false, msg: '', type: 'success' }), 4000);
  };

  const fetchDashboardData = async () => {
    try {
      const shopRes = await axios.get('http://localhost:5000/api/shops', apiConfig);
      setShops(shopRes.data);
      const notifRes = await axios.get('http://localhost:5000/api/customer/notifications', apiConfig);
      setNotifications(notifRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCustomerAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/appointments/customer', apiConfig);
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const openProfileModal = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/auth/profile', apiConfig);
      setProfileForm({ name: res.data.name, password: '' });
      setIsProfileModalOpen(true);
    } catch (err) {
      triggerToast("Error fetching profile structure", "error");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const payload = { name: profileForm.name };
      if (profileForm.password) payload.password = profileForm.password;
      const res = await axios.put('http://localhost:5000/api/auth/profile', payload, apiConfig);
      localStorage.setItem('name', res.data.name);
      setCustomerName(res.data.name);
      setIsProfileModalOpen(false);
      triggerToast("Profile data updated successfully!");
    } catch (err) {
      triggerToast("Failed to modify profile settings", "error");
    }
  };

  const handleSelectShop = async (shop) => {
    setSelectedShop(shop);
    setSelectedServices([]);
    setBookingDate('');
    setSelectedTimeSlot('');
    setReservedSlots([]);
    setCheckoutDetails(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/services/${shop._id}`, apiConfig);
      setServices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleServiceCheckboxChange = (service) => {
    const exists = selectedServices.find(s => s._id === service._id);
    if (exists) {
      setSelectedServices(selectedServices.filter(s => s._id !== service._id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
    setSelectedTimeSlot('');
    setCheckoutDetails(null);
  };

  const handleDateChange = async (dateVal) => {
    setBookingDate(dateVal);
    setSelectedTimeSlot('');
    if (!selectedShop || !dateVal) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/appointments/reserved/${selectedShop._id}/${dateVal}`, apiConfig);
      setReservedSlots(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const totalMinutes = selectedServices.reduce((sum, s) => sum + (parseInt(s.timeTaken) || 30), 0);
  const slotsNeeded = Math.ceil(totalMinutes / 60);
  const servicePriceSum = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const finalBillAmount = servicePriceSum + pendingFine;

  const isSlotBlockedForDuration = (startSlot) => {
    const startIndex = masterSlots.indexOf(startSlot);
    if (startIndex + slotsNeeded > masterSlots.length) return true;
    for (let i = 0; i < slotsNeeded; i++) {
      if (reservedSlots.includes(masterSlots[startIndex + i])) return true;
    }
    return false;
  };

  const handleReviewBooking = (e) => {
    e.preventDefault();
    if (selectedServices.length === 0 || !bookingDate || !selectedTimeSlot) {
      triggerToast("Please select services, date, and a time slot!", "error");
      return;
    }
    setCheckoutDetails({
      shopName: selectedShop.shopName,
      customerName,
      serviceName: selectedServices.map(s => s.name).join(" + "),
      timeSlot: `${selectedTimeSlot} (${slotsNeeded} Hour Block)`,
      date: bookingDate,
      totalPrice: finalBillAmount,
      fineApplied: pendingFine
    });
  };

  const handleConfirmAppointment = async () => {
    try {
      const namesCombined = selectedServices.map(s => s.name).join(" + ");
      await axios.post('http://localhost:5000/api/appointments', {
        ownerId: selectedShop._id,
        shopName: selectedShop.shopName,
        serviceName: namesCombined,
        price: finalBillAmount,
        date: bookingDate,
        timeSlot: selectedTimeSlot
      }, apiConfig);
      triggerToast("Appointment Booked Successfully!");
      if (pendingFine > 0) {
        localStorage.removeItem(`fine_${customerName}`);
        setPendingFine(0);
      }
      setCheckoutDetails(null);
      setSelectedShop(null);
      fetchDashboardData();
      fetchCustomerAppointments();
    } catch (err) {
      triggerToast("Error processing reservations", "error");
    }
  };

  const handleCancelAppointment = async (appt) => {
    try {
      await axios.put(`http://localhost:5000/api/appointments/cancel/${appt._id}`, {}, apiConfig);
      const todayStr = new Date().toISOString().split('T')[0];
      if (appt.date === todayStr) {
        localStorage.setItem(`fine_${customerName}`, 50);
        setPendingFine(50);
        triggerToast("Cancelled on same day! 50 PKR fine added.", "error");
      } else {
        triggerToast("Appointment Cancelled Successfully");
      }
      fetchDashboardData();
      fetchCustomerAppointments();
    } catch (err) {
      triggerToast("Error cancelling appt", "error");
    }
  };

  const handleClearNotification = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notifications/${id}`, apiConfig);
      setNotifications(notifications.filter(n => n._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredAppointments = appointments.filter(appt => {
    if (activeTab === 'all') return true;
    return appt.status?.toLowerCase() === activeTab;
  });

  const todayDateString = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Poppins'] antialiased">
      {uiBanner.show && (
        <div
          style={{ backgroundColor: '#39393A' }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50
          text-slate-100 border border-neutral-700 px-5 py-3 rounded shadow-lg
          text-xs tracking-wide whitespace-nowrap text-center animate-fade-in"
        >
          {uiBanner.msg}
        </div>
      )}

      <Navbar
        currentUserName={customerName}
        onOpenProfile={openProfileModal}
        roleLabel="Customer"
      />

      {pendingFine > 0 && (
        <div className="bg-red-50 border-b border-red-200 text-red-700 text-xs px-6 py-2 font-medium flex justify-between items-center max-w-7xl mx-auto mt-4 rounded">
          <span>Same-day cancellation fine pending status restriction.</span>
          <span className="font-bold bg-red-600 text-white px-2 py-0.5 rounded text-[10px]">Fine: {pendingFine} PKR</span>
        </div>
      )}

      {isProfileModalOpen && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded border border-slate-200 w-full max-w-md p-6 shadow-sm">
            <div className="border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-semibold text-slate-900 tracking-tight">Account Settings</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Manage credentials and authentication parameters.</p>
            </div>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                <input type="text" required value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50" />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Update Password</label>
                <input type="password" placeholder="Leave blank to keep old password" value={profileForm.password} onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })} className="w-full text-xs border border-slate-200 rounded p-2.5 mt-1 focus:outline-none focus:border-neutral-500 bg-slate-50 placeholder:text-slate-400" />
              </div>
              <div className="flex gap-2 justify-end pt-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsProfileModalOpen(false)} className="text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 transition-colors cursor-pointer" > Cancel </button>
                <button type="submit" style={{ backgroundColor: '#FF8552' }} className="text-white text-xs font-medium px-4 py-1.5 rounded hover:opacity-90 transition-opacity cursor-pointer" > Save Changes </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-5 rounded border border-slate-200 shadow-2xs">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-slate-900 tracking-tight">Select a Barber Shop</h2>
              <p className="text-[11px] text-slate-400 mt-0.5">Choose an authorized salon interface platform location.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {shops.map((shop) => (
                <div key={shop._id} onClick={() => handleSelectShop(shop)} className={`p-4 rounded border transition-all cursor-pointer ${ selectedShop?._id === shop._id ? 'border-neutral-500 bg-slate-50 shadow-2xs' : 'border-slate-200 bg-white hover:bg-slate-50/50' }`} >
                  <h3 className="font-semibold text-xs text-slate-900">{shop.shopName}</h3>
                  <p className="text-[11px] text-slate-400 mt-1">{shop.location}</p>
                </div>
              ))}
            </div>
          </div>

          {selectedShop && (
            <div className="bg-white p-5 rounded border border-slate-200 shadow-2xs">
              <div className="mb-4">
                <h2 className="text-sm font-semibold text-slate-900 tracking-tight"> Customize Session at <span style={{ color: '#FF8552' }} className="font-bold">{selectedShop.shopName}</span> </h2>
                <p className="text-[11px] text-slate-400 mt-0.5">Select menu services, target calendar criteria date, and open timeframe slots.</p>
              </div>
              <form onSubmit={handleReviewBooking} className="space-y-4">
                <div className="space-y-2 border border-slate-100 p-3 rounded bg-slate-50/50">
                  {services.map((svc) => (
                    <label key={svc._id} className="flex items-center justify-between p-2.5 bg-white rounded border border-slate-200 cursor-pointer text-xs" >
                      <div className="flex items-center gap-2.5">
                        <input type="checkbox" checked={selectedServices.some(s => s._id === svc._id)} onChange={() => handleServiceCheckboxChange(svc)} className="accent-neutral-800" />
                        <span className="font-medium text-slate-700">{svc.name}</span>
                      </div>
                      <span style={{ color: '#FF8552' }} className="font-semibold"> {svc.price} PKR ({svc.timeTaken}) </span>
                    </label>
                  ))}
                </div>
                {selectedServices.length > 0 && (
                  <div className="p-2.5 bg-slate-100 text-slate-700 text-[11px] rounded flex justify-between font-mono border border-slate-200">
                    <span>Total Time: <strong>{totalMinutes} mins</strong></span>
                    <span>Allocated Blocks: <strong>{slotsNeeded} Hour(s)</strong></span>
                  </div>
                )}
                <input type="date" min={todayDateString} required value={bookingDate} onChange={(e) => handleDateChange(e.target.value)} className="w-full text-xs border border-slate-200 rounded p-2.5 focus:outline-none focus:border-neutral-500 bg-slate-50" />
                {bookingDate && selectedServices.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {masterSlots.map((slot) => {
                      const disabled = isSlotBlockedForDuration(slot);
                      return (
                        <button key={slot} type="button" disabled={disabled} onClick={() => setSelectedTimeSlot(slot)} className={`text-[11px] py-1.5 rounded font-medium border transition-all ${ disabled ? 'bg-slate-100 text-slate-300 line-through cursor-not-allowed border-slate-200' : selectedTimeSlot === slot ? 'text-white font-semibold border-neutral-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50' }`} style={selectedTimeSlot === slot && !disabled ? { backgroundColor: '#39393A' } : {}} >
                          {disabled ? "Blocked" : slot}
                        </button>
                      );
                    })}
                  </div>
                )}
                <button type="submit" style={{ backgroundColor: '#39393A' }} className="w-full hover:opacity-95 text-white text-xs font-semibold py-2.5 rounded transition-opacity cursor-pointer" > Review Appointment </button>
              </form>
            </div>
          )}

          <div className="bg-white rounded border border-slate-200 shadow-2xs flex flex-col">
            <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between md:items-center gap-4 shrink-0">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 tracking-tight">My Appointments Status Feed</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">Track registration confirmations and history states.</p>
              </div>
              <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded border border-slate-200">
                {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`text-[11px] px-3 py-1 rounded capitalize transition-all font-medium cursor-pointer ${ activeTab === tab ? 'bg-white shadow-xs font-semibold' : 'text-slate-500 hover:text-slate-900' }`} style={activeTab === tab ? { color: '#FF8552' } : {}} >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-y-auto divide-y divide-slate-100 max-h-[340px]">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs italic">
                  No scheduled parameters match this specified tracking metric.
                </div>
              ) : (
                filteredAppointments.map((appt) => (
                  <div key={appt._id} className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-slate-50/50 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-semibold text-slate-900">{appt.shopName}</span>
                        <span className={`text-[9px] px-2 py-0.5 font-bold uppercase border rounded tracking-wide ${ appt.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' : appt.status === 'Confirmed' ? 'bg-orange-50 text-orange-700 border-orange-200' : appt.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200' }`} style={appt.status === 'Confirmed' ? { backgroundColor: 'rgba(255, 133, 82, 0.1)', color: '#FF8552', borderColor: 'rgba(255, 133, 82, 0.3)' } : {}} >
                          {appt.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">{appt.serviceName}</p>
                      <p className="text-[11px] text-slate-400 font-mono">Date: {appt.date} | Schedule: {appt.timeSlot} | Rate: {appt.price} PKR</p>
                    </div>
                    {appt.status !== 'Completed' && appt.status !== 'Cancelled' && (
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => handleCancelAppointment(appt)} className="w-full sm:w-auto text-red-600 border border-red-200 hover:bg-red-50 text-[11px] font-semibold px-3 py-1.5 rounded transition-all cursor-pointer" > Cancel </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-5 rounded border border-slate-200 shadow-2xs">
            <div className="mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Notification Alert Screen</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Live background server execution updates.</p>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {notifications.length === 0 ? (
                <p className="text-[11px] text-slate-400 italic text-center py-4">No active system transmissions.</p>
              ) : (
                notifications.map((notif) => (
                  <div key={notif._id} className="p-3 bg-slate-50 border border-slate-200 rounded flex justify-between items-start gap-2 text-xs">
                    <p className="text-slate-700 leading-relaxed max-w-[90%]">{notif.message}</p>
                    <button onClick={() => handleClearNotification(notif._id)} className="text-slate-400 hover:text-red-600 font-medium px-1 text-base transition-colors cursor-pointer" > &times; </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {checkoutDetails && (
            <div style={{ backgroundColor: '#39393A' }} className="rounded text-slate-100 p-5 shadow-sm border border-neutral-700">
              <div className="border-b border-neutral-700 pb-3 mb-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Confirmation Receipt</h2>
                <p className="text-[11px] text-neutral-400 mt-0.5">Verify parameters before committing data block.</p>
              </div>
              <div className="space-y-2.5 text-xs pb-3 mb-4 border-b border-neutral-700/60 font-medium">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Shop</span>
                  <span className="text-white">{checkoutDetails.shopName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Services</span>
                  <span className="text-white truncate max-w-[150px]">{checkoutDetails.serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Date & Slot</span>
                  <span className="text-white">{checkoutDetails.date} ({checkoutDetails.timeSlot})</span>
                </div>
                {checkoutDetails.fineApplied > 0 && (
                  <div className="flex justify-between text-red-400 font-semibold">
                    <span>Fine Applied</span>
                    <span>+{checkoutDetails.fineApplied} PKR</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-baseline mb-5">
                <span className="text-xs font-medium text-neutral-400">Total Bill Amount</span>
                <span style={{ color: '#FF8552' }} className="text-lg font-bold">{checkoutDetails.totalPrice} PKR</span>
              </div>
              <button onClick={handleConfirmAppointment} style={{ backgroundColor: '#FF8552' }} className="w-full text-white text-xs font-semibold py-2.5 rounded shadow-xs hover:opacity-95 transition-opacity cursor-pointer" > Get Appointment </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;