const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");

const router = express.Router();

const categoriaRoutes = require("./categoriaRoutes");

router.use("/tarefas", tarefaRoutes);
router.use("/categorias", categoriaRoutes);





module.exports = router;
 