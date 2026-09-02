const { createApp } = require('../dist/src/main')

let cached = null

module.exports = async function handler(req, res) {
  if (!cached) {
    const app = await createApp()
    await app.init()
    cached = app.getHttpAdapter().getInstance()
  }

  return cached(req, res)
}
