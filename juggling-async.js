const http = require('http');

let count = 0;
let array = [];

//go through each url
for(let i = 2; i<process.argv.length; i++){
    let collectedData = '';
    http.get(process.argv[i], function callback(response){
        //convert to string
        response.setEncoding('utf8');
        //gather all data from server
        response.on('data', function(data){
            collectedData += data;
        });
        //when all data is gathered store in an array
        response.on('end', function(){
            array[i-2] = collectedData;
            count++
            //when data for all 3 urls is gathered print them
            if(count == 3){
                for(let j = 0; j<array.length; j++){
                    console.log(array[j]);
                }
            }
        });

    });
}