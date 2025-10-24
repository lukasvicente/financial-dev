const Company = require('../model/company.model') 

module.exports = {

    async store(req, res){

        const { name } = req.body;

        try{
            const company = await Company.create({name});

            return res.status(200).json({data: company});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

    async listAll(req, res){

        const { search } = req.query;

        try{
            const filter = {};

            if (search && search.trim() !== "") {
                filter.name = {$regex: search, $options: "i" };
            }

            const company = await Company.find(filter);

            return res.status(200).json({data: company});

        }catch(error){
            console.log(error) 
            return res.status(500).json({ error: "Erro ao buscar compania" });
        }

        
    },

    async listOne(req, res){

        const id = req.params.id

        try{
            const company = await Company.findById(id);

            return res.status(200).json({data: company});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

}