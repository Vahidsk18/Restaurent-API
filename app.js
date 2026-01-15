const express = require('express')
const dotenv = require('dotenv')
const cookieParser = require('cookie-parser')
const app = express()
dotenv.config()

// Routes
const { connectDb } = require('./config/db')
const userLoginRegisterRoute = require('./routes/authRoutes')
const { checkForAuthCookie, requireAuth } = require('./middlewares/authMiddleware')
const userRoutes = require('./routes/userRoutes')
const restaurentRoute = require('./routes/restaurentRoute')
const categoryRoute = require('./routes/categoryRoute')
const foodRoute = require('./routes/foodRoute')


//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(checkForAuthCookie)


//Mongo Connection
connectDb()


app.use('/', userLoginRegisterRoute)
app.use('/user', requireAuth, userRoutes)
app.use('/restaurent', requireAuth, restaurentRoute)
app.use('/category', requireAuth, categoryRoute)
app.use('/food', requireAuth, foodRoute)


const PORT = process.env.PORT || 7000
app.listen(PORT)