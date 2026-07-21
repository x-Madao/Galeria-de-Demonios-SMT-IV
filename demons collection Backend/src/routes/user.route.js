const { Router } = require("express");

const router = Router()

const userController = require('../controllers/user.controller');

const userValidations = require('../middleware/validarUser')

//Autenticacion
router.post('/login',userValidations.validarLogin, userController.login)

//Usuarios
router.get('/', userController.verUsuarios)
router.post('/', userValidations.validarUsuario , userController.crearUsuario)

//Demonios del usuario
router.get('/obtenidos', userController.getObtenidos)
router.post('/obtenidos', userController.guardarDemonio)
router.delete('/obtenidos', userController.borrarDemonio )

//Usuario por ID
router.get('/:id/obtenidos', userController.verObtenidosUser)
router.patch('/:id',userValidations.validarUpdate,userValidations.validarIdUsuario, userController.modificarUsuario)
router.delete('/:id',userValidations.validarIdUsuario, userController.borrarUsuario)    

module.exports = router