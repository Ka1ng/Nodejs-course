const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    let fileName;
    let statusCode = 200; // Default is OK
    switch (req.url) {
        case '/':
            fileName = 'home.html';
            break;
        
        case '/about':
            fileName = 'about.html';
            break;

        case '/contact':
            fileName = 'contact.html';
            break;
            
        default:
            fileName = '404.html'; 
            statusCode = 404; // Set status to "Not Found"
            break;
    }
    res.setHeader('Content-type', 'text/html');
    res.statusCode = statusCode;
    fs.readFile('./views/' + fileName , (err, data) => {
        if (err) {
            console.log(err);
            res.end("Internal Server Error");
        } else {
            // res.write(data);
            res.end(data);
        }
    })
})

server.listen(3000, 'localhost', () => {
    console.log('server listening on port 3000')
})
