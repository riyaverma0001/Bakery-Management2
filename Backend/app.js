const express = require('express');
const ejs = require('ejs');
const path = require('path')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')
const session = require('express-session')
const flash = require('connect-flash')
const cors = require('cors')
const formidable = require('formidable')
// require('dotenv').config();

const fs = require('fs')
const config = require('./config');

const app = express();
const port = config.port;

mongoose.connect(config.mongo_uri)

.then(() => {
  console.log("MongoDB connected ✅");
})
.catch((err) => {
  console.error("MongoDB connection error ❌", err);
});

app.use(cookieParser())

app.use(session({
  secret: config.secret,  
  resave: false,
  saveUninitialized: true
}));

app.use(flash());

app.use(cors({
  origin: '*', 
  credentials: true,               
}));

app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  next();
});

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname,'view'))

app.use(express.static('public'))
app.use(express.json());
// app.use("/uploads", express.static("uploads"));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({extended:true}));

const homeRoutes = require('./router/homeRoutes')
const userRoutes = require('./router/userRoutes')
const adminRoutes = require('./router/adminRoutes')
const sectionRoutes = require('./router/sectionRoutes')
const cartRoutes = require('./router/cartRoutes')

app.use('/api', homeRoutes)
app.use('/api', userRoutes)
app.use('/api', adminRoutes)
app.use('/', sectionRoutes)
app.use('/api', cartRoutes)

//middleware for 404 error handling...
app.use((req, res, next) => {
  res.render('error404')
})

app.listen(port, () => {
    console.log(`server started at port ${port}
       `);
});