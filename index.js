const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send("Home Page")
})
app.get('/workouts',(req,res) =>{
    res.send("Workout Page")
})
app.get('/login',(req,res) =>{
    res.send("Login Page")
})
app.get('/resiter',(req,res) => {
    res.send("Register Page")
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
