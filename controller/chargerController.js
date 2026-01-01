const Charger = require("../model/charger")

exports.getCharger = async (req,res)=>{
    try {
        const data = await Charger.find()
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}


exports.postCharger = async (req,res)=>{
    try {
        const data = await Charger.create(req.body)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}


exports.putCharger = async (req,res)=>{
    try {
        const data = await Charger.findByIdAndUpdate(req.params.id,req.body,{new:true})
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}


exports.deleteCharger = async (req,res)=>{
    try {
        const data = await Charger.findByIdAndDelete(req.params.id)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}
