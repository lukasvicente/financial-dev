const Transaction = require('../model/transaction.model') 
const mongoose = require('mongoose');
const { v1: uuidv1 } = require("uuid");

module.exports = {
    
    async store(req, res){
        
        const {
            description, 
            date_competence,
            due_date,
            paid,
            value,
            payment,
            company_id,
            category_id,
            bank_account_id,
            observation,
            type_recurrence,
            parcel,
        } = req.body;

        const transactions = [];
        const uuid = uuidv1();


        try{
            if(!type_recurrence && !parcel){

                transactions.push({
                    description, 
                    paid,
                    value,
                    payment,
                    company_id,
                    category_id,
                    bank_account_id,
                    observation,
                    repeatIndex: 1,
                    repeatTotal: 1,
                    parcel: 0,
                    due_date,
                    date_competence,
                    type_recurrence,
                    family_recurrence: null
                });

            }else if( type_recurrence && !parcel){

                const totalRecurrences = type_recurrence === 'year' ? 5 : 60;

                const dueDateBase = new Date(due_date);
                const compDateBase = new Date(date_competence);

                for (let index = 0; index < totalRecurrences; index++) {

                    let nextDueDate = new Date(dueDateBase);
                    let nextCompDate = new Date(compDateBase);

                    if (type_recurrence === 'year') {
                        nextDueDate.setFullYear(nextDueDate.getFullYear() + index);
                        nextCompDate.setFullYear(nextCompDate.getFullYear() + index);
                    } else {

                        nextDueDate.setMonth(nextDueDate.getMonth() + index);
                        nextCompDate.setMonth(nextCompDate.getMonth() + index);
                    }

                    transactions.push({
                        description, 
                        paid: paid && index === 0 ? true : false,
                        value,
                        payment,
                        company_id,
                        category_id,
                        bank_account_id,
                        observation,
                        repeatIndex: index + 1,
                        repeatTotal: totalRecurrences,
                        parcel: 0,
                        due_date: nextDueDate,
                        date_competence: nextCompDate,
                        type_recurrence,
                        family_recurrence: uuid
                    });
                }

            }else if( !type_recurrence && parcel){

                const formatParcelParseInt = parseInt(parcel)

                for (let index = 0; index < formatParcelParseInt; index++) {
                    transactions.push({
                        description, 
                        paid: paid && index === 0 ? true : false,
                        value,
                        payment,
                        company_id,
                        category_id,
                        bank_account_id,
                        observation,
                        repeatIndex: index + 1,
                        repeatTotal: formatParcelParseInt,
                        parcel: formatParcelParseInt,
                        due_date: new Date(new Date(due_date).setMonth(new Date(due_date).getMonth() + index)),
                        date_competence: new Date(new Date(date_competence).setMonth(new Date(date_competence).getMonth() + index)),
                        type_recurrence,
                        family_recurrence: uuid
                    });
                }
            }

           
            const createdTransactions = await Transaction.insertMany(transactions);
            return res.status(201).json({data: createdTransactions});

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },

    async listAll(req, res){
        const { month, year, description, paid, payment, type } = req.query;
        const startDate = new Date(year, month - 1, 1);  
        const endDate = new Date(year, month, 0);
        startDate.setUTCHours(0, 0, 0, 0);
        endDate.setUTCHours(0, 0, 0, 0);

        const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const descriptionFilter = description 
            ? { description: { $regex: escapeRegex(description), $options: 'i' } }
            : {};
        const paidFilter = paid ? { paid: paid === 'sim' } : {};
        const methodPaymentFilter = payment ? { payment: payment } : {};
        const typeFilter = type ? { 'category.type': type } : {}; 
        
        try{
            const transaction = await Transaction.aggregate([
                {
                    $lookup:{
                        from: 'categories',
                        localField: 'category_id',
                        foreignField: '_id',
                        as: 'category'
                    }
                },
                {
                    $lookup:{
                        from: 'companies',
                        localField: 'company_id',
                        foreignField: '_id',
                        as: 'company'
                    }
                },
                {
                    $lookup:{
                        from: 'bank_accounts',
                        localField: 'bank_account_id',
                        foreignField: '_id',
                        as: 'bank_account'
                    }
                },
                {
                    $unset: "bank_account_id",
   
                },
                {
                    $unset: "company_id",
   
                },
                {
                    $unset: "category_id",
   
                },
                {
                    $match: {
                        ...descriptionFilter,
                        ...paidFilter,
                        ...methodPaymentFilter,
                        ...typeFilter, 
                        date_competence: {
                            $gte: startDate,
                            $lt: endDate,
                        }
                    },
                },
                {
                    $sort:{
                        date_competence: 1
                    }
                },          
            ]);

            const resume = await Transaction.aggregate([
                {
                    $lookup:{
                        from: 'categories',
                        localField: 'category_id',
                        foreignField: '_id',
                        as: 'category'
                    }
                },
                {
                    $match: {
                        ...descriptionFilter,
                        ...paidFilter,
                        ...methodPaymentFilter,
                        ...typeFilter,  
                        date_competence: {
                            $gte: startDate,
                            $lt: endDate,
                        }
                    }
                },
                { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: null,
                        totalRegister: { $sum: 1 },
                        totalReceita: {
                            $sum: { $cond: [{ $eq: ["$category.type", "receita"] }, "$value", 0] }
                        },
                        totalDespesa: {
                            $sum: { $cond: [{ $eq: ["$category.type", "despesa"] }, "$value", 0] }
                        }
                       
                    }
                },
                {
                    $unset: "_id",
   
                },      
            ])

            const resumeResponse = resume[0] || {
                totalRegister: 0,
                totalReceita: 0,
                totalDespesa: 0
            }

            return res.status(200).json({
                data: {
                    transaction, 
                    resume: resumeResponse
                }
            });

        }catch(error){
            console.error(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },

    async listOne(req, res){

        const id = req.params.id

        try{
            const transaction = await Transaction.aggregate([
                {
                    $lookup:{
                        from: 'categories',
                        localField: 'category_id',
                        foreignField: '_id',
                        as: 'category'
                    }
                },
                {
                    $lookup:{
                        from: 'companies',
                        localField: 'company_id',
                        foreignField: '_id',
                        as: 'company'
                    }
                },
                {
                    $lookup:{
                        from: 'bank_accounts',
                        localField: 'bank_account_id',
                        foreignField: '_id',
                        as: 'bank_account'
                    }
                },
                {
                    $unset: "bank_account_id",
   
                },
                {
                    $unset: "company_id",
   
                },
                {
                    $unset: "category_id",
   
                },
                {
                    $match: {
                        _id: new mongoose.Types.ObjectId(id)
                    }
                },
                          
            ]);

            return res.status(200).json({ transaction: transaction[0] });

        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

        
    },
    async update(req, res){
        const id = req.params.id
        const data = req.body

        try{
            const transaction = await Transaction.findByIdAndUpdate(id, data, { new: true });
            return res.status(200).json({ transaction });
        }catch(error){
            console.log(error) 
            return res.status(400).json({message: error.errors});
        }

    },

    async delete(req, res){
        const { id } = req.params;
        const { type } = req.body;


        if (!type) {
            return res.status(400).json({ message: "type is required" });
        }

        try{
            const current = await Transaction.findById(id);
            if (!current) {
                return res.status(404).json({ message: "Transaction not found" });
            }

            let filter;

            switch (type) {
                case 'currentItem':
                    filter = { _id: current._id };
                    break;

                case 'pastItems':
                    if (current.family_recurrence) {
                        filter = {
                            family_recurrence: current.family_recurrence,
                            date_competence: { $lte: current.date_competence }
                        };
                    } else {
                        filter = { _id: current._id };
                    }
                    break;

                case 'futureItems':
                    if (current.family_recurrence) {
                        filter = {
                            family_recurrence: current.family_recurrence,
                            date_competence: { $gte: current.date_competence }
                        };
                    } else {
                        filter = { _id: current._id };
                    }
                    break;

                case 'allItems':
                    if (current.family_recurrence) {
                        filter = { family_recurrence: current.family_recurrence };
                    } else {
                        filter = { _id: current._id };
                    }
                    break;

                default:
                    return res.status(400).json({ message: "Invalid type" });
            }

            let result;
            if (filter._id) {
                const r = await Transaction.deleteOne(filter);
                result = { deletedCount: r.deletedCount || 0 };
            } else {
                const r = await Transaction.deleteMany(filter);
                result = { deletedCount: r.deletedCount || 0 };
            }

            return res.status(200).json({ data: result });

        }catch(error){
            console.log(error);
            return res.status(400).json({message: error.message || error.errors});
        }
    }

}