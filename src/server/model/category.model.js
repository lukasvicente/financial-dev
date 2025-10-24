const mongoose = require('../database');

const CategorySchema = new mongoose.Schema({

    name:{
        type: String,
        required: true,

    },

    type:{
        type: String,
        required: true,

    },

    kind:{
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

const Category = mongoose.model('category', CategorySchema);
 
module.exports = Category;