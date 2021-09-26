// app.js
const express = require('express');
const connectDB = require('./config/db');
var cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

// routes
const feedback = require('./routes/feedback');


const app = express();

// Connect Database
connectDB();

//since mongoose promise is depreciated, we overide it with node's promise
mongoose.Promise = global.Promise;

// cors
app.use(cors({ origin: true, credentials: true }));

// Init Middleware
app.use(express.json({ extended: false }));

// use Routes
app.use('/student', feedback);

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
  });

  app.use((err, req, res, next) => {
    console.log(err);
    next();
  });

const port = process.env.PORT || 5000;

if(process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'client', 'build')));
  
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'client', 'build', 'index.html'))
    });
    
  }

app.listen(port, () => console.log(`Server running on port ${port}`));