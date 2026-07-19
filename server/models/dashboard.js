const mongoose = require("mongoose");

const dashboardSchema = new mongoose.Schema({
    shieldStatus: String,
    protection: Number,
    threatsBlocked: Number,
    liveGuard: Boolean
});

module.exports = mongoose.model("Dashboard", dashboardSchema);