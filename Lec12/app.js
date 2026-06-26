const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');

// setting view engine to ejs
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
// explicitly set the directory for view
app.use(express.static(path.join(__dirname, 'public')));



app.get('/', (req, res)=>{
    res.render('index');
});

app.get('/read', async (req, res)=>{
    let allUsers = await userModel.find();
    console.log('All users:', allUsers);
    res.render('read', {users: allUsers});
});

app.post('/create', async (req, res)=>{
    console.log('Request body:', req.body);
    let {name, email, image} = req.body;
    console.log('Received:', {name, email, image});
    const createdUser = await userModel.create({
        name: name,
        email: email,
        image: image
    });
    console.log('Created user:', createdUser);
    
    res.redirect('/read');
});

app.get('/delete/:id', async (req, res)=>{
    let userId = req.params.id;
    // console.log('Deleting user with ID:', userId);
    await userModel.findByIdAndDelete(userId);
    res.redirect('/read');
});

app.get('/edit/:id', async (req, res)=>{
    let userId = req.params.id;
    let userData =  await userModel.findById(userId);
    res.render('edit', {user: userData});
});

app.post('/update/:userId', async (req, res)=>{
    let userId = req.params.userId;
    let {name, email, image} = req.body;
    let newUser = await userModel.findByIdAndUpdate(userId, {name, email, image}, {new: true});
    console.log('Updated user:', newUser);
    res.redirect('/read');
});

app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
});