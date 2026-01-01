const {getCharger,postCharger,putCharger,deleteCharger} = require("../controller/chargerController")

const route = require("express").Router()

route.get("/",getCharger)
route.post("/",postCharger)
route.put("/:id",putCharger)
route.delete("/:id",deleteCharger)

module.exports = route
