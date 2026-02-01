const { v4 } = require("uuid")
const { read_file, write_file } = require("../api/file-system")


//get all
const getAllDrinks = (req, res) => {
    try {
        const fileData = read_file("drinks.json")
        res.status(200).json(fileData)
    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//get add
const getAddDrinks = (req, res) => {
    try {
        const { title, price } = req.body
        const fileData = read_file("drinks.json")

        fileData.push({
            id: v4(),
            title,
            price
        })
        write_file("drinks.json", fileData)
        res.status(201).json({
            massage: "added new drinks"
        })

    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//getOne
const getOneDrinks = (req, res) => {
    try {
        const { id } = req.params;
        const fileData = read_file("drinks.json");
        const foundedDrink = fileData.find((item) => item.id === id)
        if (!foundedDrink) {
            return res.status(404).json({
                massage: " not found"
            })
        }
        res.status(201).json(foundedDrink)
    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//update 
const updateDrinks = (req, res) => {
    try {
        const { id } = req.params;
        const { title, price} = req.body
        const fileData = read_file("drinks.json")
        const foundedDrink = fileData.find((item) => item.id === id)
         if(!foundedDrink){
            return res.status(404).json({
                massage: "fruit not found"
            })
         }
         fileData.forEach((item)=>{
            if(item.id===id){
               item.title=title?  title:item.title
               item.price=price? price:item.price
            }
         })
     write_file("drinks.json", fileData)
        res.status(201).json({
            massage: "updated"
        })

    } catch (error){
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//delete
const DeleteDrinks = (req, res) => {
    try {
        const { id } = req.params;
        const fileData = read_file("drinks.json")
        const foundedDrink = fileData.find((item) => item.id === id)
         if(!foundedDrink){
            return res.status(404).json({
                massage: "fruit not found"
            })
         }
         fileData.forEach((item,index)=>{
            if(item.id===id){
                fileData.splice(index,1)
               
            }
         })
     write_file("drinks.json", fileData)
        res.status(201).json({
            massage: "deleted"
        })

    } catch (error){
        res.status(500).json({
            massage: error.massage,
        })
    }
}

module.exports = {
   getAllDrinks,
   getAddDrinks,
   getOneDrinks,
   updateDrinks,
   DeleteDrinks
}

