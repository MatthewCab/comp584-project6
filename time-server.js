const net = require('net');

const server = net.createServer(function listener(socket){
    //get current date and time
    const date = new Date();

    //format with appropriate number of spaces for each value
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');

    //set up format
    const formatDate = `${year}-${month}-${day} ${hour}:${minute}\n`;

    //write data and close socket
    socket.end(formatDate);

});
//listen to provided port
server.listen(process.argv[2]);