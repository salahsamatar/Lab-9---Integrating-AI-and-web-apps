import express from 'express'
import { engine } from 'express-handlebars'
import router from './routes/index.js'

const app = express()
const PORT = 3000

// set up hadlebars
app.engine('hbs', engine({ extname: '.hbs', defaultLayout: 'main' }))
app.set('view engine', 'hbs')
app.set('views', './views')

app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

app.use('/', router)

app.listen(PORT, () => {
    console.log(`server running at http://127.0.0.1:${PORT}`)
})
