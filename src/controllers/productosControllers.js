import Producto from "../models/ProductoModel.js";


//-----------------------------CONTROLLERS PRODUCTOS.
//Controlador para recibir servicios. (GET)
export const recibirProductos = async (req, res) => {

  try {
    const productos = await Producto.find();

    if (producto.length === 0) {
      return res.status(404).json({
        ok: false,
        msg: "No hay ningún producto"
      })
    };

    res.status(200).json({
      ok: true,
      msg: 'Recibiendo productos......',
      productos
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};



//Controlador para recibir un producto por su ID. (GET)
export const recibirProductoPorId = async (req, res) => {

  try {
    const id = req.params.id;
    const producto = await Producto.findById(id);

    if(!producto) {
      return res.status(404).json(
        {
          ok: false,
          msg: "No se encontró ningún producto con ese id."
      })
    };

    res.status(200).json({
      ok: true,
      msg: 'Recibiendo un Producto por su ID......',
      producto
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};



//Controlador para modificar un producto por su ID. (PUT)
export const modificarProductoById = async (req, res) => {

  try {
    const id = req.params.id;
    const productoModificado = await Producto.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

    if(!productoModificado) {
      return res.status(404).json(
        {
          ok: false,
          msg: "No se encontró ningún producto con ese id."
      })
    }
    res.status(201).json({
      ok: true,
      msg: 'Modificando o actualizando un Producto por su ID......',
      productoModificado
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};



//Controlador para eliminar un producto por su ID. (DELETE)
export const eliminarProductoByID = async (req, res) => {

  try {
    const id = req.params.id;
    const productoAEliminar = await Producto.findByIdAndDelete(id);

    if (!productoAEliminar) {
       return res.status(404).json({
        ok: false,
        msg: 'No se encontró ningun producto con ese id....'
      })
    };

    res.status(200/*204*/).json({
      ok: true,
      msg: 'Producto eliminado......'
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};



//Controlador para crear un producto nuevo.
export const crearProducto = async (req, res) => {

  try {
    //Crear una instancia de Producto que recoja los datos de req.body.
    const producto = new Producto(req.body);
    //Guardar/crear producto con los datos de req.body.
    const productoGuardado = await producto.save();

    if(!productoGuardado) {
      return res.status(409).json(
        {
          ok: false,
          msg: "Revisa los datos del producto."
      })
    }

    res.status(201).json({
      ok: true,
      msg: 'Producto creado.....',
      productoGuardado
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: 'Error de servidor.',
      error: error.message
    })
  }

};