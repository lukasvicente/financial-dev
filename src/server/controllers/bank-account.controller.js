const BankAccount = require('../model/bank-account.model') 

module.exports = {

    async store(req, res){

        const { name_account, bank, value_initial } = req.body;

        try{
            const bankAccount = await BankAccount.create({name_account, bank, value_initial });

            return res.status(201).json({data: bankAccount});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },

    async listAll(req, res){

        try{
            const bankAccount = await BankAccount.find();

            return res.status(200).json({data: bankAccount});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

    async listOne(req, res){

        const id = req.params.id

        try{
            const bankAccount = await BankAccount.findById(id);

            return res.status(200).json({data: bankAccount});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'});
        }

        
    },

}