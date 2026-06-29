const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['customer', 'owner'], required: true },
    shopName: { type: String, default: "" },
    location: { type: String, default: "" },
    openTime: { type: String, default: "" },  
    closeTime: { type: String, default: "" }, 
    slots: [{ type: String }]                
});

const ServiceSchema = new mongoose.Schema({
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },      
    price: { type: Number, required: true },     
    timeTaken: { type: String, required: true }  
});

const AppointmentSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: { type: String, required: true },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    shopName: { type: String, required: true },
    serviceName: { type: String, required: true },
    price: { type: Number, required: true },
    date: { type: String, required: true },      
    timeSlot: { type: String, required: true },  
    status: { type: String, enum: ['Pending', 'Confirmed'], default: 'Pending' }
});

const NotificationSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['Reminder', 'Offer'], default: 'Reminder' },
    isRead: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = {
    User: mongoose.model('User', UserSchema),
    Service: mongoose.model('Service', ServiceSchema),
    Appointment: mongoose.model('Appointment', AppointmentSchema),
    Notification: mongoose.model('Notification', NotificationSchema)
};