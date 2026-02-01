const{Router}=require("express")
const { getAllAnimals, getAddAnimals, getOneAnimals, updateAnimal, DeleteAnimal } = require("../controller/animal.controller")



const animalRouter=Router()

animalRouter.get("/get_all_animals",getAllAnimals)
animalRouter.post("/add_animals",getAddAnimals)
animalRouter.get("/get_one_animals/:id",getOneAnimals)
animalRouter.put("/update_animals/:id",updateAnimal)
animalRouter.delete("/delete_animals/:id",DeleteAnimal)
module.exports=animalRouter