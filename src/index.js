const express = require("express")

// postman://auth/callback?code=97f0898142088a2a99d696265416b7a49791e833149ff0fbbf042f8ce13279f1
const app = express()
app.get("/profile",(req,res)=>{
  res.send({firstName: "Rajnandini", lastName:"Mahajan"})
})


app.post("/profile",(req, res) => {
   res.send("Profile created successfully!")
})

app.delete("/profile",(req,res) => {
   res.send("User deleted Successfully!")
})

app.use("/",(req, res)=>{
   res.send('Welcome in Node JS Server')
})

app.use("/login",(req, res)=>{
   res.send('Welcome in login JS Server')
})

app.use("/userdetails",(req, res)=>{
   res.send('Welcome in userdetails JS Server')
})

app.listen(3000, () =>{
    console.log('sever is started successfully.....')
})