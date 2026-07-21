const { Demonio } = require('../models')

const verDemonios = async (req,res) =>{

    const todosLosDemonios = await Demonio.findAll()

    res.status(200).json(todosLosDemonios)
}

module.exports = { verDemonios }