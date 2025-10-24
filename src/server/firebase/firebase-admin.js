const admin = require('firebase-admin');
const serviceAccount = require('./../compass-vivo-firebase.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

 
module.exports = admin;