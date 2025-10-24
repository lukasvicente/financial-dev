const mongoose = require('../database');

const CompanySchema = new mongoose.Schema({

    name:{
        type: String,
        required: true,

    },

    createAt:{
        type: Date,
        default:Date.now,
    },

    updateAt:{
        type: Date,
        default:Date.now,
    }
});

const Company = mongoose.model('company', CompanySchema);
 
module.exports = Company;