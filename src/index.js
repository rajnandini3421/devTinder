const express = require("express")

const app = express()

// app.use("/",(req, res)=>{
//    res.send('Welcome in Node JS Server')
// })

app.use("/login",(req, res)=>{
   res.send('Welcome in login JS Server')
})

app.use("/userdetails",(req, res)=>{
   res.send('Welcome in userdetails JS Server')
})

app.listen(3000, () =>{
    console.log('sever is started successfully.....')
})