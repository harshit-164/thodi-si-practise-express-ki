const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '/public')));

app.get('/', function(req, res, next){
    fs.readdir(path.join(__dirname, 'files'), function(err, files){
        if (err) return next(err);
        console.log('files:', files);
        res.render('index', { files: files });
    });
});

app.get('/files/:filename', function(req, res, next){
    const filepath = path.join(__dirname, 'files', req.params.filename);
    fs.readFile(filepath, 'utf8', function(err, data){
        if (err) return next(err);
        res.render('show', { filename: req.params.filename, content: data });
    });
});

app.get('/edit/:fileName', function(req, res, next){
    res.render('edit', { filename: req.params.fileName });
});

app.post('/edit/:fileName', function(req, res, next){
    const previousFilePath = path.join(__dirname, 'files', req.body.previousFilename);
    const newFilePath = path.join(__dirname, 'files', req.body.newFilename); 

    console.log(previousFilePath);
    console.log(newFilePath);

    fs.rename(previousFilePath, newFilePath, function(err){
        if (err) return next(err);
        console.log('File renamed successfully');
        res.redirect('/');
    });
});

app.post('/create', function(req, res){
    console.log(req.body);
    fs.writeFile(`./files/${req.body.title}.txt`, req.body.content, function(err){
        if (err) {
            console.error('Error writing file:', err);
            return res.status(500).send('Internal Server Error');
        } else{
            console.log('File created successfully');
            res.redirect('/');
        }
    })
});

app.post("/delete", function(req, res){
    const filepath = path.join(__dirname, 'files', req.body.filename);
    fs.unlink(filepath, function(err){
        if (err) return res.status(500).send('Internal Server Error');
        console.log('File deleted successfully');
        res.redirect('/');
    });
});


app.use(function(error, req, res, next) {
    console.error(error.stack);
    res.status(500).send('Something broke!');
});


app.listen(3000, function(){
    console.log("Server is running on port 3000");
});

