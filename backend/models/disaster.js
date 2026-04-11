const mongoose = require("mongoose");

const DisasterSchema = new mongoose.Schema({
    disaster_type: String,
    magnitude:Number,
    subtype: String,
    country: String,
    location: String,
    total_affected: Number,
    total_deaths: Number,
    latitude: Number,
    longitude: Number,
    year: Number
});

module.exports = mongoose.model("Disaster", DisasterSchema);