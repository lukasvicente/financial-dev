const admin = require('../firebase/firebase-admin');
const { signInWithEmailAndPassword } = require('firebase/auth');
 
module.exports = {
    
    async createUser(req, res){

        const { email, password, displayName } = req.body;

        const data = {
            email,
            password, 
            displayName
        }
        
        const response = await admin.auth().createUser(data)

        if(!email){
            return res.status(400).json({ message: "Email required"  });
        }
        if(!password){
            return res.status(400).json({ message: "Password required"  });
        }

        try{
            console.log('resp', response)
            return res.status(201).json({ message: "Created user!"  });
            
        }catch(error){
            console.log(error) 
            return res.status(500).json(error)

        }
        
    } 
}