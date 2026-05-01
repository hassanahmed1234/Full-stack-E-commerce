const express = require('express')
const connectDB = require('./src/helperfunc/DB')
const cors = require('cors')
const dotenv= require('dotenv')
const dns = require('node:dns')
const authRoutes = require('./src/routes/authRoutes')
const productRoutes = require('./src/routes/productRoutes')
const orderRoutes = require('./src/routes/orderRoutes')

dns.setServers([
    '1.1.1.1','8.8.8.8'
])

dotenv.config()

let app = express()

app.use(express.json())
app.use(cors())
connectDB()


app.get('/health',(req,res)=>{
    res.json({
        status : 200,
        messege:'All set'
    })
})


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);


app.listen(process.env.PORT,()=>{
  console.log('server is running on port'+ process.env.PORT)
})