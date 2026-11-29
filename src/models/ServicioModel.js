import {Schema, model} from 'mongoose';

//Creamos instancia de la clase Schema, para posteriormente crear un modelo de servicio.
const ServicioSchema = new Schema(
    {
        nombre: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        descripcion: {
            type: String,
            default: "Sin descripción.",
            trim: true
        },
        precio: {
            type: Number,
            required: true,
            min: 0
        }
    }
);


//Teniendo instanciada la clase Schema, creamos el modelo.
const Servicio = model("Servicio", ServicioSchema);
export default Servicio;
