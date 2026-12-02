const {simulate} = require('../util/dataService')
const data = {
    newReleases:require('../data/newReleases'),
    upcoming:require('../data/upcoming'),
    other:require('../data/other')
}


async function getNew() {
    return simulate(data.newReleases, 1200, 1)
}

async function getUpcoming() {
    return simulate(data.upcoming, 800)
}

async function getOther() {
    return simulate(data.other, 1500)
}


module.exports = { getNew, getUpcoming, getOther }