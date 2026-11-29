import Servicio from "../models/ServicioModel.js";


//-----------------------------CONTROLLERS SERVICIOS.
//Controlador para recibir todos los servicios (GET).
export const recibirServicios = async (req, res) => {

  try {
    //recogemos todos los servicios, de la clase Servicio con .find()
    const servicios = await Servicio.find();

    //Si no existe ningun servicio...
    if (servicios.length === 0) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningun servicio....'
      })
    }

    //Si existe...
    res.status(200).json({
      ok: true,
      msg: 'Recibiendo servicios......',
      servicios
    });

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    });
  }

};



//Controlador para recibir un servicio por su ID (GET).
export const recibirServicioPorId = async (req, res) => {

  try {
    //Recogemos el id de los servicios.
    const id = req.params.id;
    //Usamos metodo findById de la clase Servicio.
    const servicio = await Servicio.findById(id);

    // console.log('ID recibido:', id);
    // console.log('Servicio encontrado:', servicio);

    //Si no existe ningun servicio con ese id...
    if (!servicio) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningun servicio con ese id....'
      })
    }

    // Si existe un servicio con ese id...
    res.status(200).json({
      ok: true,
      msg: 'Recibiendo un servicio por su ID......',
      servicio
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    });
  }

};



//Controlador para modificar un servicio por su ID (PUT). 
export const modificarServicioById = async (req, res) => {

  try {
    //Recogemos el id de los servicios.
    const id = req.params.id;
    //Usamos metodo findByIdAndUpdate() de la clase Servicio.
    const servicioModificado = await Servicio.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

    // Si no existe un servicio con ese id...
    if (!servicioModificado) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningun servicio con ese id....'
      })
    }

    // Si existe un servicio con ese id...
    res.status(201).json({
      ok: true,
      msg: 'Modificando o actualizando un servicio por su ID......',
      servicioModificado
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    });
  }

};



//Controlador para eliminar un servicio por su ID (DELETE).
export const eliminarServicioByID = async (req, res) => {

  try {
    //Recogemos el id de los servicios.
    const id = req.params.id;
    const servicioAEliminar = await Servicio.findByIdAndDelete(id);

    // Si no existe un servicio con ese id...
    if (!servicioAEliminar) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningun servicio con ese id....'
      })
    };

    // Si existe un servicio con ese id...
    res.status(200/*204*/).json({
      ok: true,
      msg: 'Servicio eliminado......'
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};



//Controlador para crear un servicio nuevo (POST).
export const crearServicio = async (req, res) => {

  try {
    const nuevoServicio = new Servicio(req.body);
    const servicioGuardado = await nuevoServicio.save();

    if(!servicioGuardado) {
      return res.status(409).json(
        {
          ok: false,
          msg: "Revisa los datos del servicio."
      })
    }

    res.status(201).json({
      ok: true,
      msg: 'servicio creado.....',
      servicioGuardado
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};