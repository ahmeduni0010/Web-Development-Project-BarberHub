const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const { User, Service, Appointment, Notification } = require('./models');

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/barberhub')
    .then(() => console.log("Connected to MongoDB Compass successfully!"))
    .catch(err => console.log("Database connection error: ", err));

// Authentication Middleware
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).json({ message: "No token provided" });

    try {
        const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET || 'fallback_secret');
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized Token" });
    }
};

// --- AUTH ROUTES ---
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password, role, shopName, location, openTime, closeTime } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: "Required fields are missing!" });
        }
        let slotsArray = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM"];
        
        const newUser = new User({
            name, email, password, role, 
            shopName: shopName || "", 
            location: location || "", 
            openTime: openTime || "09:00 AM", 
            closeTime: closeTime || "10:00 PM", 
            slots: slotsArray
        });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Registration error", error: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1d' });
        res.json({ token, role: user.role, name: user.name, userId: user._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET Current Profile Details
app.get('/api/auth/profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT Update Profile Details
app.put('/api/auth/profile', verifyToken, async (req, res) => {
    try {
        const { name, password, shopName, location, openTime, closeTime } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (name) user.name = name;
        if (password) user.password = password; 
        
        if (user.role === 'owner') {
            if (shopName !== undefined) user.shopName = shopName;
            if (location !== undefined) user.location = location;
            if (openTime !== undefined) user.openTime = openTime;
            if (closeTime !== undefined) user.closeTime = closeTime;
        }

        await user.save();
        res.json({ message: "Profile updated successfully!", name: user.name });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- SHOP & SERVICE ROUTES ---
app.get('/api/shops', verifyToken, async (req, res) => {
    try {
        const shops = await User.find({ role: 'owner' }).select('-password');
        res.json(shops);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/services', verifyToken, async (req, res) => {
    try {
        const { name, price, timeTaken } = req.body;
        const newService = new Service({ ownerId: req.user.id, name, price, timeTaken });
        await newService.save();
        res.status(201).json({ message: "Service added successfully", service: newService });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/services/:ownerId', verifyToken, async (req, res) => {
    try {
        const services = await Service.find({ ownerId: req.params.ownerId });
        res.json(services);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/services/:id', verifyToken, async (req, res) => {
    try {
        await Service.findByIdAndDelete(req.params.id);
        res.json({ message: "Service deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- APPOINTMENT WORKFLOW ROUTES ---
app.post('/api/appointments', verifyToken, async (req, res) => {
    try {
        const { ownerId, shopName, serviceName, price, date, timeSlot } = req.body;
        const newAppointment = new Appointment({
            customerId: req.user.id, customerName: req.user.name, ownerId, shopName, serviceName, price, date, timeSlot, status: 'Pending'
        });
        await newAppointment.save();
        res.status(201).json({ message: "Appointment added successfully!", appointment: newAppointment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/appointments/customer', verifyToken, async (req, res) => {
    try {
        const appointments = await Appointment.find({ customerId: req.user.id }).sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/appointments/reserved/:ownerId/:date', verifyToken, async (req, res) => {
    try {
        const { ownerId, date } = req.params;
        const appointments = await Appointment.find({ ownerId, date, status: { $ne: 'Cancelled' } });
        const reservedSlots = appointments.map(appmt => appmt.timeSlot);
        res.json(reservedSlots);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/owner/appointments', verifyToken, async (req, res) => {
    try {
        const appointments = await Appointment.find({ ownerId: req.user.id }).sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/appointments/confirm/:id', verifyToken, async (req, res) => {
    try {
        await Appointment.findByIdAndUpdate(req.params.id, { status: 'Confirmed' });
        res.json({ message: "Appointment marked as confirmed!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/appointments/complete/:id', verifyToken, async (req, res) => {
    try {
        await Appointment.findByIdAndUpdate(req.params.id, { status: 'Completed' });
        res.json({ message: "Appointment marked as completed successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/appointments/cancel/:id', verifyToken, async (req, res) => {
    try {
        await Appointment.findByIdAndUpdate(req.params.id, { status: 'Cancelled' });
        res.json({ message: "Appointment successfully cancelled" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- NOTIFICATION HANDLERS ---
app.post('/api/reminders/dispatch', verifyToken, async (req, res) => {
    try {
        const { customerId, message } = req.body;
        const notification = new Notification({ customerId, message, type: 'Reminder' });
        await notification.save();
        res.status(201).json({ message: "Reminder dispatched successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/customer/notifications', verifyToken, async (req, res) => {
    try {
        const notifications = await Notification.find({ customerId: req.user.id }).sort({ createdAt: -1 });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/notifications/:id', verifyToken, async (req, res) => {
    try {
        await Notification.findByIdAndDelete(req.params.id);
        res.json({ message: "Cleared" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));