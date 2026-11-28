const http = require('http');

const server = http.createServer(function callback(request, response){
    const url = new URL(request.url, 'https://localhost');
    const date = new Date(url.searchParams.get('iso'));

    //first endpoint for path '/api/parsetime'
    if(url.pathname == '/api/parsetime'){
        //get time
        const time = {
            hour: date.getHours(),
            minute: date.getMinutes(),
            second: date.getSeconds()
        }
        //send http status and convert to json string
        response.writeHead(200, { 'Content-Type': 'application/json'});
        response.end(JSON.stringify(time));
    }
    //second endpoint for path '/api/unixtime'
    else if(url.pathname == '/api/unixtime'){
        //return UNIX epoch time in milliseconds
        const time = {
            unixtime: date.getTime()
        }
        //send http status and convert to json string
        response.writeHead(200, { 'Content-Type': 'application/json'});
        response.end(JSON.stringify(time));
    }
});
//listen to port
server.listen(process.argv[2]);

