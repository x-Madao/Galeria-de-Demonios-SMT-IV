const { userSchema,loginSchema, updateSchema } = require('../schemas/user.schema')
const { User } = require('../models')


const validarUsuario = (req,res,next) => {
    const { error } = userSchema.validate(req.body)

    if(error){
        return res.status(400).json({
            code:error.details[0].message})

    }
    next()
} 

const validarLogin = (req,res,next) => {
    const { error } = loginSchema.validate(req.body)

    if(error){
        return res.status(400).json({
            code:error.details[0].message})
    }
    next()
} 

const validarIdUsuario = async (req,res,next) => {
    
    const { id } = req.params
    const userEncontrado = await User.findByPk(id)

    if(!userEncontrado){
        return res.status(404).json({message:`No existe el usuario con el id ${id}`})
    }

    req.user = userEncontrado
    next()
}

const validarUpdate = (req,res,next) => {
    const { error } = updateSchema.validate(req.body)

    if(error){
        return res.status(400).json({
            code:error.details[0].message})
    }
    next()
} 

module.exports = { validarUsuario, validarIdUsuario, validarLogin, validarUpdate }

