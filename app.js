console.log("Node.js Lab 03 - Initial Setup");

const fs = require('fs');

fs.readFile('file.txt', 'utf8', function (err, data) {
    if (err) throw err;
    console.log(data);
});