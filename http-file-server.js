const fs = require('fs');
const http = require('http')


const server = http.createServer(function callback(request, response){
    const read = fs.createReadStream(process.argv[3]);
    read.pipe(response);
});

server.listen(process.argv[2]);