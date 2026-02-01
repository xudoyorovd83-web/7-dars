const { v4 } = require("uuid")
const { read_file, write_file } = require("../api/file-system")


//get all
const getAllAnimals = (req, res) => {
    try {
        const fileData = read_file("animal.json")
        res.status(200).json(fileData)
    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//get add
const getAddAnimals = (req, res) => {
    try {
        const { title, color } = req.body
        const fileData = read_file("animal.json")

        fileData.push({
            id: v4(),
            title,
            color
        })
        write_file("animal.json", fileData)
        res.status(201).json({
            massage: "added new "
        })

    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//getOne
const getOneAnimals = (req, res) => {
    try {
        const { id } = req.params;
        const fileData = read_file("animal.json");
        const foundedAnimal = fileData.find((item) => item.id === id)
        if (!foundedAnimal) {
            return res.status(404).json({
                massage: " not found"
            })
        }
        res.status(201).json(foundedAnimal)
    } catch (error) {
        res.status(500).json({
            massage: error.massage,
        })
    }
}
//update 
const updateAnimal = (req, res) => {
    try {
        const { id } = req.params;
        const { title, color} = req.body
        const fileData = read_file("animal.json")
        const foundedAnimal = fileData.find((item) => item.id === id)
         if(!foundedAnimal){
            return res.status(404).json({
                massage: "fruit not found"
            })
         }
         fileData.forEach((item)=>{
            if(item.id===id){
               item.title=title?  title:item.title
               item.color=color? color:item.color
            }
         })
     write_file("animal.json", fileData)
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
const DeleteAnimal = (req, res) => {
    try {
        const { id } = req.params;
        const fileData = read_file("animal.json")
        const foundedAnimal = fileData.find((item) => item.id === id)
         if(!foundedAnimal){
            return res.status(404).json({
                massage: " not found"
            })
         }
         fileData.forEach((item,index)=>{
            if(item.id===id){
                fileData.splice(index,1)
               
            }
         })
     write_file("animal.json", fileData)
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
  getAllAnimals,
  getAddAnimals,
  getOneAnimals,
  updateAnimal,
  DeleteAnimal
}


