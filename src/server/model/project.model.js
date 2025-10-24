const mongoose = require('../database');

const ProjectSchema = new mongoose.Schema({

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

const Project = mongoose.model('project', ProjectSchema);
 
module.exports = Project;