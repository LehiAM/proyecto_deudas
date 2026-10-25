const express = require('express');
const cors = require('cors');

const app = express();

//middleware
app.use(cors()); //permite peticiones desde el frontend si viene de puertos distintos
app.use(express.json()); //esto hace posible procesar json desde las peticiones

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

//? INSERTAR DEUDA
app.post('/api/deudas', async(req, res) => {
    

    try {

        const { nombre_deuda, monto_deuda, nombre_acreedor } = req.body;

        //Validar información
        if(!nombre_deuda || !monto_deuda || !nombre_acreedor){
            return res.status(400).json({error: 'Todos los campos son obligatorios.' });
        }

        //*la variable 'nombre_deuda' es lo mismo que 'descripcion'. 
        //*En la app aparecerá como nombre_deuda, pero en la bdd será 'descripcion'
        const queryadd = 'INSERT INTO deudas (monto_deuda, descripcion, fecha, acreedor) VALUES ($1,$2,NOW(),$3) RETURNING *';
        const valores = [monto_deuda, nombre_deuda, nombre_acreedor];
        const result = await pool.query(queryadd, valores);

        res.status(201).json({
            mensaje: 'Registro insertado con éxito',
            usuario: result.rows[0],
        });

        
    } catch (error) {
        console.error(error.message);
        res.status(500).json({error: 'Hubo un error al insertar en la base de datos'});
    }

    console.log(req.body);
    console.log("llegó bien???")
    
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


