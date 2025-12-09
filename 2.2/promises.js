const fs = require('node:fs').promises;

function readFileContents(fileName) {
    return fs.readFile(fileName, 'utf-8');
}

readFileContents("test.txt")
    .then(contents => {
        console.log(contents);
    });