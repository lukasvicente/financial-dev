const mongoose = require('mongoose');

mongoose.connect(process.env.VITE_SOME_MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: process.env.VITE_SOME_MONGODB_NAME
});

module.exports = mongoose;