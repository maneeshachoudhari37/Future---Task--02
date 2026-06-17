const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB (Replace with your actual MongoDB URI string)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:2017/minicrm')
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.log("Database Connection Error: ", err));

// Define the Database Schema
const LeadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    source: { type: String, default: 'Website Form' },
    status: { type: String, enum: ['new', 'contacted', 'converted'], default: 'new' },
    notes: { type: String, default: '' }
}, { timestamps: true });

const Lead = mongoose.model('Lead', LeadSchema);

// --- API ROUTES (CRUD Operations) ---

// 1. Create a Lead (Simulating a website form submission)
app.post('/api/leads', async (req, res) => {
    try {
        const newLead = new Lead(req.body);
        const savedLead = await newLead.save();
        res.status(201).json(savedLead);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 2. Read All Leads (For your Admin Dashboard)
app.get('/api/leads', async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        res.status(200).json(leads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Update Lead Status & Notes
app.put('/api/leads/:id', async (req, res) => {
    try {
        const updatedLead = await Lead.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status, notes: req.body.notes },
            { new: true } // returns the modified document
        );
        res.status(200).json(updatedLead);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});