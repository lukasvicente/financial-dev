const mongoose = require('../database');

const TransactionSchema = new mongoose.Schema({

    description:{
        type: String,
        required: true,

    },

    due_date:{
        type: Date,
        required: true,

    },

    paid:{
        type: Boolean,
        required: true,

    },
    
    payment:{
        type: String,
        required: true,

    },

    observation:{
        type: String,
        required: false,

    },

    parcel:{
        type: Number,
        required: false,

    },

    date_competence:{
        type: Date,
        required: true,

    },

    repeatIndex:{
        type: Number,
        required: false,

    },

    repeatTotal:{
        type: Number,
        required: false,

    },

    number_document:{
        type: String,
        required: false,

    },
    type_recurrence:{
        type: String,
        required: false,

    },
    family_recurrence:{
        type: String,
        required: false,

    },
    value:{
        type: Number,
        required: false,

    },

    company_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'company',
      required: true
    },

    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'category',
      required: true
    },

    bank_account_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'bank_account',
      required: true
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

const Transaction = mongoose.model('transaction', TransactionSchema);
 
module.exports = Transaction;