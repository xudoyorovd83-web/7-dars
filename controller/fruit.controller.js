const { v4 } = require("uuid")
const { read_file, write_file } = require("../api/file-system")


//get all
const getAllFruit = (req, res) => {
    try {
        const fileData = read_file("fruit.json")
        res.status(200).json(fileData)
    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//get add
const getAddFruit = (req, res) => {
    try {
        const { title, price } = req.body
        const fileData = read_file("fruit.json")

        fileData.push({
            id: v4(),
            title,
            price
        })
        write_file("fruit.json", fileData)
        res.status(201).json({
            massage: "added new fruit"
        })

    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//getOne
const getOneFruit = (req, res) => {
    try {
        const { id } = req.params;
        const fileData = read_file("fruit.json");
        const foundedFruit = fileData.find((item) => item.id === id)
        if (!foundedFruit) {
            return res.status(404).json({
                massage: "fruit not found"
            })
        }
        res.status(201).json(foundedFruit)
    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//update 
const updateFruits = (req, res) => {
    try {
        const { id } = req.params;
        const { title, price} = req.body
        const fileData = read_file("fruit.json")
        const foundedFruit = fileData.find((item) => item.id === id)
         if(!foundedFruit){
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
     write_file("fruit.json", fileData)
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
const DeleteFruits = (req, res) => {
    try {
        const { id } = req.params;
        const fileData = read_file("fruit.json")
        const foundedFruit = fileData.find((item) => item.id === id)
         if(!foundedFruit){
            return res.status(404).json({
                massage: "fruit not found"
            })
         }
         fileData.forEach((item,index)=>{
            if(item.id===id){
                fileData.splice(index,1)
               
            }
         })
     write_file("fruit.json", fileData)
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
    getAllFruit,
    getAddFruit,
    getOneFruit,
    updateFruits,
    DeleteFruits
}