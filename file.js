const { error } = require("console");
const fs = require("fs");

// Read

// readFile method give back err and data.
// fs.readFile('./doc/text.txt', (err, data) => {
//     if (err) {
//         console.log(err);
//         return;
//     } 
//     console.log(data.toString());
// } )

// Write
// If a new file name is passed, a new file will be created but not folder.
// Asynchronous
if (!fs.existsSync('./doc/text123.txt')) {
    fs.writeFile('./doc/text123.txt', 'Hello Dark Knight!', (err) => {
        if (err) return console.log(err);
        console.log('File saved!');
    })
} else {
    // Delete
    fs.unlink('./doc/text123.txt', (err) => {
        if (err) throw err;
        console.log('File deleted');
    })
}


if (fs.existsSync('./new-folder')) {
    // Delete Folder
    fs.rmdir('./new-folder', (err) => {
        if (err) return console.log(err);
        console.log('Folder deleted');
    })
} else {
    // Create Folder
    fs.mkdir('./new-folder', (err) => {
        if (err) return console.log(err);
        console.log('Folder created');
    })
}
