const http = require('http');

//get url
const site = process.argv[2];

http.get(site, function callback(response){
    //convert to string
    response.setEncoding('utf8');
    //listen for events
    response.on('data', function(data){
        console.log(data);
    });
});