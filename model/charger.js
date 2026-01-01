const mongoose = require("mongoose")

const chargerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    power:{
        type:String,
        required:true
    },
    company:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("Charger",chargerSchema)
