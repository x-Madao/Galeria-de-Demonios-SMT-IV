const { where } = require('sequelize')
const { User, Demonio, Obtenidos } = require('../models')
const { Op } = require("sequelize")

const verUsuarios = async (req,res) => {
    try{
        
        const allUsers = await User.findAll()
        
        res.status(200).json(allUsers)

    }
    catch(error){
        console.error('Algo salio mal',error.message)
        res.status(500).json({message:'Error del servidor'})
    }
}

const login = async(req,res) =>{
    try{
        const { email, password } = req.body

        const emailNormalizado = email.toLowerCase()

        const user = await User.findOne({where:{
            email: emailNormalizado,
            password}})

        if(!user){
            return res.status(404).json({code:"email-password-incorrectos"})
        }
        
        return res.status(200).json({id: user.id,nombre: user.nombre, email: user.email})
    }catch(error){
        res.status(500).json({
            message:'Error al loguear',
            error:error.message})
    }
}

const crearUsuario = async (req,res) => {

    try{
        const { nombre, email, password } = req.body

        const validarNombre = await User.findOne({where:{nombre}})
        const validarEmail = await User.findOne({where:{email}})

        if(validarNombre){
            return res.status(409).json({code:"nombre-no-disponible"})
        }
        if(validarEmail){
            return res.status(409).json({code:"email-en-uso"})
        }

        const nombreNormalizado = nombre.toLowerCase()
        const emailNormalizado = email.toLowerCase()

        const nuevoUsuario = await User.create({ 
            nombre:nombreNormalizado,
             email: emailNormalizado,
              password })
        
        res.status(201).json(nuevoUsuario)

    } catch(error){
        console.error('Algo salio mal',error.message)
        res.status(500).json({message:'Error del servidor'})
    }
}

const modificarUsuario = async(req,res) => {

    try{

        const user = req.user

        const {nombre, email, passwordActual, passwordNueva} = req.body

        if(nombre !== undefined){
            const nombreExiste = await User.findOne({where:{nombre, id:{[Op.ne]:user.id}}})
            
            if(nombreExiste){
                return res.status(409).json({code:"nombre-no-disponible"})
            }
        }

        if(email !== undefined){
            const emailExiste = await User.findOne({where:{email, id:{[Op.ne]:user.id}}})

            if(emailExiste){
                return res.status(409).json({code:"email-en-uso"})
            }
        }

        if(passwordActual !== undefined){

            if(user.password !== passwordActual){
                return res.status(404).json({code:"password-incorrecta"})
            }

            await user.update({ password:passwordNueva})
            return res.status(200).json(user)
        }
        
        await user.update(req.body)

        return res.status(200).json(user)
        
    }catch(error){
        console.error('Algo salio mal',error.message)
        res.status(500).json({message:"Error del servidor"})
}

}

const borrarUsuario = async (req,res) => {

    try{

        await req.user.destroy()

        res.status(200).json({code:"usuario-eliminado"})
    }
    catch(error){
        console.error('Algo salio mal',error.message)
        res.status(500).json({message:'Error del servidor'})
    }
}

const guardarDemonio = async (req,res) => {

    const { userId,nombre } = req.body

    const demonioSeleccionado = await Demonio.findOne({
        where:{nombre}})

    if(!demonioSeleccionado){
        return res.status(404).json({code:"demonio-inexistente"})
}

    const existe = await Obtenidos.findOne({where:
         { userId, demonioId: demonioSeleccionado.id}})

    if(existe){
        return res.status(409).json({
            code:"demonio-existe"
        })
    }

    const guardar = await Obtenidos.create({ 
        userId,
        demonioId: demonioSeleccionado.id})

    res.status(200).json({})

}


const borrarDemonio = async(req,res) =>{
    const { userId,nombre } = req.body

    const demonioSeleccionado = await Demonio.findOne({
        where:{nombre}})

    if(!demonioSeleccionado){
        return res.status(404).json({code:"demonio-inexistente"})
}

    const existe = await Obtenidos.findOne({where:
         { userId, demonioId: demonioSeleccionado.id}})

    if(!existe){
        return res.status(409).json({
            code:"demonio-inexistente"
        })
    }

    await Obtenidos.destroy({ 
        where:{
            userId,
            demonioId: demonioSeleccionado.id}
        })

    res.status(200).json({})

}

const verObtenidosUser = async(req,res) =>{
    const {id} = req.params

    const obtenidos = await Obtenidos.findAll({
        where:{userId:id}
    })

    res.status(200).json(obtenidos)
}

//Solo vista
const getObtenidos = async(req,res) =>{

    const obtenidos = await Obtenidos.findAll()

    res.status(200).json(obtenidos)
}
module.exports = { 
    verUsuarios, crearUsuario, borrarUsuario,
     login, guardarDemonio, borrarDemonio,
    verObtenidosUser, getObtenidos, modificarUsuario }