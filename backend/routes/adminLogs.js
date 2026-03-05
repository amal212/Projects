const express = require('express');
const router = express.Router();
const AdminLog = require('../models/AdminLog');

// GET all logs (latest first)
router.get('/', async (req, res) => {
    try {
        const logs = await AdminLog.find().sort('-createdAt').limit(500);
        res.json(logs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create log entry
router.post('/', async (req, res) => {
    try {
        const log = new AdminLog(req.body);
        await log.save();
        res.status(201).json(log);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE all logs
router.delete('/all', async (req, res) => {
    try {
        await AdminLog.deleteMany({});
        res.json({ message: 'All logs cleared' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
