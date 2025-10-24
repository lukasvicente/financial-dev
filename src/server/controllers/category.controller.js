const Category = require('../model/category.model') 

module.exports = {

    async store(req, res){

        const { name, type, kind } = req.body;

        try{
            const category = await Category.create({name, type, kind});

            return res.status(201).json({data: category});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },

    async listAll(req, res){
        const { type } = req.query;


        try{
            const filter = {};

            if (type && type.trim() !== "") {
                filter.type = type;
            }

            const category = await Category.find(filter);

            return res.status(200).json({data: category});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },

    async listOne(req, res){

        const id = req.params.id

        try{
            const category = await Category.findById(id);

            return res.status(200).json({data: category });

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },

}