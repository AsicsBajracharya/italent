import express from 'express'
import {ENV} from './lib/env.js'
import path from 'path'
const app = express()

app.get('/health', (req, res) =>{
    res.status(200).json({
        message: 'api is running!'
    })
})

app.get('/books', (req, res) =>{
    res.status(200).json({
        message: 'this is the books endpoint'
    })
})

const __dirname = path.resolve()

if(ENV.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, '../frontend/dist')))
    //any other routes will display the react app
    app.get('/{*any}', (req, res) =>{
        res.sendFile(path.join(__dirname, '../frontend', 'dist', 'index.html'))
    })
}


app.listen(ENV.PORT, () =>{
    console.log('listening on port', ENV.PORT)
})