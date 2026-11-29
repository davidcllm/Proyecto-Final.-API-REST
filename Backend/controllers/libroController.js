const Libro = require('../models/Libro');

// Obtener todos los libros
exports.obtenerLibros = async (req, res) => {
    try {
        const libros = await Libro.find();
        res.json(libros);
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al obtener los libros' });
    }
};

// Obtener un libro por ID
exports.obtenerLibroPorId = async (req, res) => {
    try {
        const libro = await Libro.findById(req.params.id);
        if (!libro) {
            return res.status(404).json({ msg: 'Libro no encontrado' });
        }
        res.json(libro);
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al obtener el libro' });
    }
};

// Agregar un nuevo libro
exports.crearLibro = async (req, res) => {
    try {
        // req.body contiene los datos enviados en formato JSON
        const nuevoLibro = new Libro(req.body);
        await nuevoLibro.save();
        res.status(201).json(nuevoLibro);
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al crear el libro' });
    }
};

// Actualizar un libro existente (PUT)
exports.actualizarLibro = async (req, res) => {
    try {
        // { new: true } devuelve el documento ya actualizado; runValidators valida el esquema
        const libroActualizado = await Libro.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!libroActualizado) {
            return res.status(404).json({ msg: 'Libro no encontrado' });
        }
        res.json(libroActualizado);
    } catch (error) {
        res.status(400).json({ error: 'Hubo un error al actualizar el libro' });
    }
};

// Eliminar un libro
exports.eliminarLibro = async (req, res) => {
    try {
        const libroEliminado = await Libro.findByIdAndDelete(req.params.id);
        if (!libroEliminado) {
            return res.status(404).json({ msg: 'Libro no encontrado' });
        }
        res.json({ msg: 'Libro eliminado correctamente', libro: libroEliminado });
    } catch (error) {
        res.status(500).json({ error: 'Hubo un error al eliminar el libro' });
    }
};