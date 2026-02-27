const express = require ('express')

const app = express()

//Routing
app.get('/', (req, res) => {
    res.send('Hola mundo')
})
app.listen(4000, () => {
    console.log('Servidor funcionando')
})
