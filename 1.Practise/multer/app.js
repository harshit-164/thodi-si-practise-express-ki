const express = require('express');
const app = express();
const path = require('path');
const multer = require('multer');
const crypto = require('crypto');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/images/uploads')
    },
    filename: function (req, file, cb) {
        crypto.randomBytes(12, function(err, bytes){
            const fn = bytes.toString('hex') + path.extname(file.originalname);
            cb(null, fn)
        });
    }
});

const upload = multer({ storage: storage })
// const upload = multer ({
//     dest: './public/images/uploads/'
// });

app.get('/', (req, res)=>{
    res.render('profile');
});

app.post('/create', upload.single('profilePic'), async (req, res)=>{
    
    console.log(req.file);
    res.send('done')
});

app.set('view engine', 'ejs');


app.listen(3000, ()=>{
    console.log('http://localhost:3000/');
});



