const fs = require('fs');
const path = require('path');

//read directory containing files
fs.readdir(process.argv[2], function callBack(err, list) {
    for(i = 0; i<list.length; i++){
        //check if files have the same extension
        if(path.extname(list[i]) == '.' + process.argv[3]){
            console.log(list[i]);
        }
    }
});