const path = require('path')
const express = require('express')
const {ApiError, createGuard, validate} = require('./guard-kit')
const data = {
    newReleases:require('./data/newReleases'),
    upcoming:require('./data/upcoming'),
    other:require('./data/other')
}

const guard = createGuard()
const app = express()


app.set('view engine', 'ejs') // view engine refers to the type of templating, change based on used templating agent
app.set('views', path.join(__dirname, 'views')) // views folder as nav folder
app.use(express.json())
app.use(express.urlencoded())
app.use(express.static(path.join(__dirname, 'public'))) // public folder as home folder, this is why assets are stored/referenced from here



// 404
app.use(/.*/, (req, res) => res.status(404).render('not-found'))

app.listen(5000, () => {
    console.log(`Server listening on http://localhost:5000`)
    console.log(puzzles)
})