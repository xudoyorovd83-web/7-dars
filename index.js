const express =require("express")
require("dotenv").config()
const cors=require("cors")
const fruitRouter= require("./router/fruit.routes")
const animalRouter=require("./router/animal.routes")
const drinksRouter=require("./router/drinks.routes")



const app=express()
const PORT=process.env.PORT || 3000
app.use(cors())
app.use(express.json())

//router
app.use(animalRouter)
app.use(fruitRouter)
app.use(drinksRouter)







app.listen(PORT,()=>{
    console.log("server is running"+PORT);
    
})  