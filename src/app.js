const express = require('express')

const app = express()

app.get('/test', (req, res) => {
  res.send('test endpoint')
})

app.get('/', (req, res) => {
  res.send('/ endpoint')
})

module.exports = app
