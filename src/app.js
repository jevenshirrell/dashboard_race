const path = require('path')
const express = require('express')
const {ApiError, createGuard, validate} = require('./guard-kit')
const {getNew, getUpcoming, getOther} = require('./controllers/controller')
const optional = require('./util/optional')

const guard = createGuard()
const app = express()


app.set('view engine', 'ejs') // view engine refers to the type of templating, change based on used templating agent
app.set('views', path.join(__dirname, '../', 'views')) // views folder as nav folder
app.use(express.json())
app.use(express.urlencoded())
app.use(express.static(path.join(__dirname, '../', 'public'))) // public folder as home folder, this is why assets are stored/referenced from here

// Routes
app.get('/sequential', async (req, res) => {
  const start = Date.now()

  try {
    const upcomingData = await getUpcoming()
    const newData = await optional(getNew)
    const otherData = await optional(getOther)
    
    res.render('dashboard', {
      loadTime:Date.now() - start,
      tabs:{ upcomingData, newData, otherData }
    })
  } catch (err) {
    if (upcomingData.length === 0) throw err
  }

})
app.get('/parallel', async (req, res) => {
  const start = Date.now()
  const [upcomingData, newData, otherData] = await Promise
    .allSettled([ getUpcoming(), optional(getNew), optional(getOther) ])
    .then((i) => {if (i.status === 'fulfilled') i.value})
    .catch(() => {console.log(upcomingData); if (upcomingData.length === 0) throw err})

  res.render('dashboard', {
    loadTime:Date.now() - start,
    tabs:{ upcomingData, newData, otherData }
  })
})

// Error
app.use((err, req, res, next) => {
  console.log(err.message)
  res.render('error', {loadTime:0})
})

app.listen(5000, () => {
    console.log(`Server listening on http://localhost:5000`)
})