module.exports = async function optional(loader) {
    try {
        return await loader()
    } catch (err) {
        console.error(`Panel failed: ${err.message}`)
        return []
    }
}