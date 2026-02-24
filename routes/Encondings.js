const express = require("express");
const router = express();
const encodingsController = require("../controllers/encondingsControllers");

router.get("/",  encodingsController.consultar);

router.route("/:id")
    .get(encodingsController.consultarId);

module.exports = router;
