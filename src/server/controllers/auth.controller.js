const { auth } = require('../firebase/firebase-client');
const { signInWithEmailAndPassword } = require('firebase/auth');
 
module.exports = {

    async loginUserAndPassword(req, res){

        const { email, password } = req.body;

        
        const userCredential = await signInWithEmailAndPassword(auth, email, password).catch(error =>{

            const errorCode = error.code;
            const errorMessage = error.message;

            if (errorCode === 'auth/invalid-credential'){
                return res.status(400).json({message: 'Usuario ou password incorreto!'})
            }
            
            return res.status(400).json({message: errorMessage})
        });

        try{
            const user = userCredential.user;
            const idToken = await user.getIdToken();

            return res.status(200).json({ data: {
                id: userCredential.user.uid,
                email: userCredential.user.email,
                token: idToken
                }
            });
            
        }catch(error){
            console.log(error) 
            return res.status(400).json({message: 'Error, tente novamente'})
        }
        
    }
}