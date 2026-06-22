const express = require("express");
const app = express();
const userModel = require("./userModel");

app.get('/', (req, res)=>{
    res.send("Hey");
});

app.get('/create', async (req, res) => {
        let createUser = await userModel.create({
            name: "Harshit-Trivedi",
            email: "harshit@gmail.com",
            password: "Harshit@123"
        }); res.send(createUser);
});

app.get('/update', async (req, res) => {
        
    let updateUser = await userModel.findOneAndUpdate(
  { name: "Harshit" },
  { email: "harshit@gmail.com" },
  { returnDocument: "after" }
);
        res.send(updateUser);
});

app.get('/read', async (req, res)=>{
    let users = await userModel.find();
    res.send(users)
});

app.get('/delete', async (req, res)=>{
    let users = await userModel.findOneAndDelete({name:"Harshit"});
    res.send(users)
});

app.listen(3000, function(){
    console.log("Working");
});