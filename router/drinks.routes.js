const{Router}=require("express")
const { getAllDrinks, getAddDrinks, getOneDrinks, updateDrinks, DeleteDrinks } = require("../controller/drinks.controller")



const drinksRouter=Router()

drinksRouter.get("/get_all_drinks",getAllDrinks)
drinksRouter.post("/add_drinks",getAddDrinks)
drinksRouter.get("/get_one_drinks/:id",getOneDrinks)
drinksRouter.put("/update_drinks/:id",updateDrinks)
drinksRouter.delete("/delete_drinks/:id",DeleteDrinks)
module.exports=drinksRouter