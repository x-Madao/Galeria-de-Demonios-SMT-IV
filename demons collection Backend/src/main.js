
const express = require('express');
require('dotenv').config()

const db = require('./models')
const app = express();
const cors = require('cors')
const PORT = process.env.PORT || 3000;

const demoniosRoutes = require('./routes/demonio.route')
const usuariosRoutes = require('./routes/user.route')

app.use(cors())

app.use(express.json());

//RUTAS

app.use('/demons',demoniosRoutes)
app.use('/users',usuariosRoutes)



//SINCRO CON BASE DE DATOS
async function iniciarServidor(){
    try {
        console.log('Sincronizando base de datos...');

        await db.sequelize.sync({ force: false });

        console.log('Base de datos sincronizada');

       app.listen(PORT, () => { 
        
        console.log(` Servidor corriendo en: http://localhost:${PORT} `);
       })
        
    } catch (error) {
        console.error('Error conectando con la base de datos:', error.message);
    }
}

iniciarServidor();
