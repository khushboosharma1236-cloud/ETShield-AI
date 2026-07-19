const mongoose = require("mongoose");

const emergencySchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    phone:{
        type:String,
        required:true
    },

    relationship:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

module.exports = mongoose.model("EmergencyContact", emergencySchema);