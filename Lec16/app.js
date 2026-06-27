const express = require('express');
const app = express();
const userModel = require('./models/user');
const postModel = require('./models/post');


app.get('/', (req, res)=>{
    res.send("Hello");
});

app.get('/create', async (req, res)=>{
    let user = await userModel.create({
        username: 'harshit',
        email: 'harshit12@gmail.com',
        age: 21
    });
    res.send(user);
    console.log(user.email);
});

app.get('/post/create', async (req, res)=>{
    let post = await postModel.create({
        postdata: "hello mera naam harshit hai, mai ek engineer hu",
        user: "6a3e5680eb73a447bfda620a"
    });
    let user = await userModel.findOne({_id: "6a3e5680eb73a447bfda620a"});
    user.posts.push(post._id);
    await user.save();

    res.send({post, user});
});

app.listen(3000);