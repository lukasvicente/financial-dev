const mongoose = require('../database');

const BankAccountSchema = new mongoose.Schema({

    name_account:{
        type: String,
        required: true,

    },

    bank:{
        type: String,
        required: true,

    },

    value_initial:{
        type: Number,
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

const BankAccount = mongoose.model('bank_account', BankAccountSchema);
 
module.exports = BankAccount;