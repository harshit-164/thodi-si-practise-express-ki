// got express
const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// to get the path for static files
const path = require('path');

const userModel = require('./models/user.js');

// for parsing cookie
const cookieParser = require('cookie-parser');

// to set view engine to ejs
app.set('view engine', 'ejs');

// to get data from inputs and urls
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// to get exact directory of static files
app.use(express.static(path.join(__dirname, 'public')));

// to parse cookie
app.use(cookieParser());

// getting routes
app.get('/', function (req, res){
    res.render('index')
});

// create krne ke liye
app.post('/create', function (req, res){
    //destructuring kiya
    let{username, email, password, age} = req.body;

    //bcrypt package se salt add kiya using genSalt method! baadme uss salt ko hash password ke saath add kiya! isme sh256 algo use hota hai
    bcrypt.genSalt(10, (err, salt)=>{
        bcrypt.hash(password, salt, async (err, hash)=>{
            let createdUser = await userModel.create({
                username,
                email,
                password: hash,
                age
            });
            // jwt se hamne server se ek token liya! uss token ke help se hum user ko login krwayenge! isko cookie ke form mai save krte hai!
            let token = jwt.sign({email}, "secretkey");
            res.cookie('token', token);

            res.send(createdUser);
        })

        
    })


});

app.get('/logout', function (req, res){
    res.cookie('token', '');
    res.redirect('/');
});

app.get('/login', function(req, res){
    res.render('login');
})

app.post('/login', async function (req, res){
    let user = await userModel.findOne({email: req.body.email});
    if(!user) return res.send("no you canrt go!")

    bcrypt.compare(req.body.password, user.password, function (err, result){
        if(result){
            let token = jwt.sign({email: user.email}, 'secretkey');
            res.cookie('token', token);
            res.send('yes you can go!');
        }
        else res.send("no you cant go!")
    });  
});

// server starts
app.listen(3000);