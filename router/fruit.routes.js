const{Router}=require("express")
const { getAllFruit, getAddFruit, getOneFruit, updateFruits, DeleteFruits } = require("../controller/fruit.controller")


const fruitRouter=Router()

fruitRouter.get("/get_all_fruits",getAllFruit)
fruitRouter.post("/add_fruits",getAddFruit)
fruitRouter.get("/get_one_fruits/:id",getOneFruit)
fruitRouter.put("/update_fruits/:id",updateFruits)
fruitRouter.delete("/delete_fruits/:id",DeleteFruits)
module.exports=fruitRouter