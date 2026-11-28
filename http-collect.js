const http = require('http');

//get url
const site = process.argv[2];
let collectedData = '';

http.get(site, function callback(response){
    //convert to string
    response.setEncoding('utf8');
    //gather all data from server
    response.on('data', function(data){
        collectedData += data;
    });
    //print integer and complete string when all data is gathered
    response.on('end', function(){
        console.log(collectedData.length);
        console.log(collectedData);
    });

});