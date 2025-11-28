const express = require("express");
const router = express.Router();
const membrosController = require("../controllers/membrosController");

router.get("/", membrosController.listar);
router.get("/:id", membrosController.buscarPorId);
router.post("/", membrosController.criar);
router.put("/:id", membrosController.atualizar);
router.delete("/:id", membrosController.deletar);

module.exports = router;
