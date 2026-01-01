const mongoose = require("mongoose")

const mobileSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    modelName:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("Mobile1",mobileSchema)
