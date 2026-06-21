const fs = require ('node:fs');

fs.writeFile('message.txt', 'hello ji', function (err){
    if (err) throw err;
    else console.log('File is created successfully.');
})