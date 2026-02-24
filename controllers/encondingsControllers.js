const postgreSQL = require("../database/conexion");

class encondingsControllers {
    constructor() {
        
    }

    consultar(req, res) {
        res.json({message: "Encodings consultados correctamente"});
    }

    consultarId(req, res) {
        const { id } = req.params;
        res.json({message: `Encodings consultados correctamente con ID: ${id}`});
    }

    ingresar(req, res) {
        res.json({message: "Encodings insertados correctamente"});
    }

    actualizar(req, res) {
        
    }

    eliminar(req, res) {

    }
}

module.exports = new encondingsControllers();