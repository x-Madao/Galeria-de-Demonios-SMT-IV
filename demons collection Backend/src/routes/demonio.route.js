const { Router } = require("express");
const router = Router()

const demoniosController = require('../controllers/demonio.controller')

router.get('/', demoniosController.verDemonios)

module.exports = router