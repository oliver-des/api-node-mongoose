import mongoose from 'mongoose'

const conectarDB = async () => {
    try {
       await mongoose.connect(process.env.URI)
       return 'Conectado correctamente con la bbdd.'
        
    } catch (error) {
        throw { 
            msg:'Error al conectar en la bbdd.',
             error:error
            }
    }

}

export default conectarDB;