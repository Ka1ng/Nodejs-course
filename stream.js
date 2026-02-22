const fs = require('fs');
const readStream = fs.createReadStream("./doc/large-text.txt");
const writeStream = fs.createWriteStream("./doc/large-write.txt");


// Chunking large data into small pieces.

// readStream.on("data", (chunk) => {
//     writeStream.write(chunk)
//     writeStream.write("=====================Chunk===================");
// })

readStream.pipe(writeStream);