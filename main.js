const express = require('express')
const path = require('path')
const app = express()

app.use(express.static(__dirname))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

app.get('/about', (req, res) => {
    res.send("<h1>About Us</h1><p>We make fresh bakery items daily.</p>")
})

app.get('/contact', (req, res) => {
    res.send("<h1>Contact Us</h1><p>Email: bakery@gmail.com</p>")
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})