const map = require('through2-map');
const http = require('http');

const server = http.createServer(function callback(inStream, outStream){
    //receive and convert only POST requests
    if(inStream.method == 'POST'){
        //convert characters to string and to upper-case by chunks
        inStream.pipe(map(function (chunk) {  
            return chunk.toString().toUpperCase();  
        })).pipe(outStream);
    }
});  
//listen to port
server.listen(process.argv[2]);

