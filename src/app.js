const path = require('path')
const express = require('express')
const {ApiError, createGuard, validate} = require('./guard-kit')
const {getNew, getUpcoming, getOther} = require('./controllers/controller')

const guard = createGuard()
const app = express()


app.set('view engine', 'ejs') // view engine refers to the type of templating, change based on used templating agent
app.set('views', path.join(__dirname, '../', 'views')) // views folder as nav folder
app.use(express.json())
app.use(express.urlencoded())
app.use(express.static(path.join(__dirname, '../', 'public'))) // public folder as home folder, this is why assets are stored/referenced from here


app.get('/', (req, res) => {
    res.render('dashboard', {data:[{
    "releaseDate": "2026-11-27",
    "name": "Revival's in the Air",
    "artist": [
      {
        "name": "Forrest Frank",
        "spotify": "https://open.spotify.com/search/Forrest%20Frank/artists",
        "instagram": "https://www.instagram.com/forrestfrank/",
        "appleMusic": "https://music.apple.com/us/artist/forrest-frank/1436657314"
      },
      {
        "name": "Elevation Rhythm",
        "spotify": "https://open.spotify.com/search/Elevation%20Rhythm/artists",
        "instagram": "https://www.instagram.com/elevationrhythm/",
        "appleMusic": "https://music.apple.com/us/search?term=Elevation%20Rhythm"
      }
    ],
    "type": "single",
    "imageUrl": "https://picsum.photos/seed/revivals-in-the-air/400/400",
    "sourceUrl": "https://www.jesusfreakhideout.com/releases/default.asp"
  }]})
})

// 404
// app.use(/.*/, (req, res) => res.status(404).render('not-found'))

app.listen(5000, () => {
    console.log(`Server listening on http://localhost:5000`)
})