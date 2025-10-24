const Project = require('../model/project.model') 

module.exports = {

    async store(req, res){

        const { name } = req.body;

        try{
            const project = await Project.create({name});

            return res.status(200).json({data: project});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

    async listAll(req, res){

        try{
            const project = await Project.find();

            return res.status(200).json({data: project});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

    async listOne(req, res){

        const id = req.params.id

        try{
            const project = await Project.findById(id);

            return res.status(200).json({data: project});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

}