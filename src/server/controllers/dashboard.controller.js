const Transaction = require('../model/transaction.model') 
const mongoose = require('mongoose');

const formatDate = (value) => {

    const formatDate = new Date(value)
    const resultFormatDate = new Intl.DateTimeFormat('pt-BR', {timeZone: 'UTC'}).format(formatDate);

    return resultFormatDate;
}

module.exports = {

    async transactionBackwardDueDate(req, res) {
        const today = new Date();
        
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

                
        const yearNow = new Date().getFullYear();
        const monthNow = new Date().getMonth() + 1;

        const startDate = new Date(yearNow, monthNow - 1, 1);  
        const endDate = new Date(yearNow, monthNow, 0);
        startDate.setUTCHours(0, 0, 0, 0);
        endDate.setUTCHours(0, 0, 0, 0);

        
        try{
            const transactions = await Transaction.find({
                $or: [
                   
                    {
                        date_competence: { $lt: today },
                        paid: false
                    },
                     
                    
                ],
                $and:[
                    {
                        date_competence: {
                            $gte: startDate,
                            $lt: endDate
                        },
                        paid: false
                    }
                ]
            }).sort({ date_competence: 1 });

            const data = transactions.map(transaction => {
                const dateCompetence = new Date(transaction.date_competence);
                const isOverdue = formatDate(dateCompetence) < formatDate(today);

                return {
                    dateCompetence: formatDate(dateCompetence),
                    description: transaction.description,
                    status: isOverdue ? 'Em atraso' : 'Vence hoje'
                };
            });
            
            return res.status(200).json({data: data});

        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    },
    
    async graficPieGroupType(req, res) {
        
        const yearNow = new Date().getFullYear();
        const monthNow = new Date().getMonth() + 1;

        const startDate = new Date(yearNow, monthNow - 1, 1);  
        const endDate = new Date(yearNow, monthNow, 0);
        startDate.setUTCHours(0, 0, 0, 0);
        endDate.setUTCHours(0, 0, 0, 0);

        const colors = ["blue.solid", "orange.solid", "pink.solid", "green.solid", "purple.solid", "red.solid", "yellow.solid"];

        try {
            const aggregateData = await Transaction.aggregate([
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'category_id',
                        foreignField: '_id',
                        as: 'category'
                    }
                },
                {
                    $match: {
                        paid: true,
                        date_competence: {
                            $gte: startDate,
                            $lt: endDate
                        },
                        'category.type': 'despesa'
                    }
                },
                { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: "$category.name",
                        value: { $sum: "$value" }
                    }
                },
                {
                    $sort: { "value": -1 }
                }
            ]);

            const data = aggregateData.map((item, index) => ({
                name: item._id || "Sem categoria",
                value: item.value,
                color: colors[index % colors.length]
            }));

            return res.status(200).json({
                data: data
            });
            
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Internal server error' });
        }

    },

    async graficHomeRecepeitAndExpenseYear(req, res){
        const yearNow = new Date().getFullYear();

        const startDate = new Date(yearNow, 0, 1);  
        const endDate = new Date(yearNow, 12, 0);
        startDate.setUTCHours(0, 0, 0, 0);
        endDate.setUTCHours(0, 0, 0, 0);

        const monthNames = [
            "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
        ];
        const data = [];
        
        try{
            const monthlyData = await Transaction.aggregate([
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'category_id',
                        foreignField: '_id',
                        as: 'category'
                    }
                },
                {
                    $match: {
                        paid: true,
                        date_competence: {
                            $gte: startDate,
                            $lt: endDate,
                        }
                    }
                },
                { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: { $month: "$date_competence" },
                        receita: {
                            $sum: { $cond: [{ $eq: ["$category.type", "receita"] }, "$value", 0] }
                        },
                        despesa: {
                            $sum: { $cond: [{ $eq: ["$category.type", "despesa"] }, "$value", 0] }
                        }
                    }
                },
                {
                    $sort: { "_id": 1 }
                }
            ]);


            for (let month = 1; month <= 12; month++) {
                const monthData = monthlyData.find(item => item._id === month);
                data.push({
                    receita: monthData ? monthData.receita : null,
                    despesa: monthData ? monthData.despesa : null,
                    month: monthNames[month - 1]
                });
            }

            return res.status(200).json({
                data: data
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    },

    async cardHome(req, res){
        
        const yearNow = new Date().getFullYear();
        const monthNow = new Date().getMonth() + 1;

        const startDate = new Date(yearNow, 0, 1);  
        const endDate = new Date(yearNow, 12, 0);
        startDate.setUTCHours(0, 0, 0, 0);
        endDate.setUTCHours(0, 0, 0, 0);

        const startDateMonth = new Date(yearNow, monthNow - 1, 1);  
        const endDateMonth = new Date(yearNow, monthNow, 0);
        startDateMonth.setUTCHours(0, 0, 0, 0);
        startDateMonth.setUTCHours(0, 0, 0, 0);
 

        const paidFilter = { paid: true };

        try {
          
            const resumeCard = await Transaction.aggregate([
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
                    ...paidFilter,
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
        ]);

        const resumeQTDMonthPaid = await Transaction.aggregate([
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
                    date_competence: {
                        $gte: startDateMonth,
                        $lt: endDateMonth,
                    },
                    'category.type': 'despesa'
                }
            },
            {
                $group: {
                    _id: null,
                    totalRegister: { $sum: 1 },
                    totalPaid: {
                        $sum: { $cond: [{ $eq: ["$paid", true] }, 1, 0] }
                    },
                     
                }
            },
            {
                $unset: "_id"
            }
        ]);
 
        let resumeResponse = resumeCard[0] || 
        {
            totalRegister: 0,
            totalReceita: 0,
            totalDespesa: 0
        }

        let resumeMonthResponse = resumeQTDMonthPaid[0] || {
            totalRegister: 0,
            totalPaid: 0,
        }

        return res.status(200).json({
            data: {
                resumeYear: resumeResponse,
                resumeMonth: resumeMonthResponse
            }
        });

        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }
        
}