const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hola mundo');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});

app.get('/deudas', async(req,res) => {
    /* res.json({
        mensaje: "Hola desde Express!",
        estado: "éxito",
        codigo: 200
    }); */
    try{
        //const consulta1 = await pool.query('SELECT * FROM deudas');
        const consulta1 = await pool.query('SELECT * FROM usuario');
        res.json(consulta1.rows);
    }catch(error){
        console.error(error);
        res.status(500).send('Error al consultar la base de datos');
    }
});

//? ESTOS ES PARA LA BDD
const pool = require('./db');

pool.query('SELECT NOW()', (err, result) => {
    if(err){
        console.error(err);
    }else{
        console.log(result.rows[0]);
    }
});


