const mongoose = require('mongoose');

const adminLogSchema = new mongoose.Schema({
    logId: {
        type: String,
        unique: true
    },
    action: {
        type: String,
        required: true,
        uppercase: true,    // normalise to UPPERCASE automatically
        trim: true,
    },
    details: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    userId: {
        type: String,   // email of the admin performing the action
        default: 'System'
    },
    ipAddress: {
        type: String,
        default: 'unknown'
    },
    userAgent: {
        type: String,
        default: 'unknown'
    }
}, { timestamps: true });

// Auto-generate logId before save
adminLogSchema.pre('save', async function () {
    if (!this.logId) {
        this.logId = `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
});

module.exports = mongoose.model('AdminLog', adminLogSchema);
