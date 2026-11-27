const fs = require('fs');
const path = require('path');

module.exports = function (directory, extension, callback){
    //read directory
    fs.readdir(directory, function (err, list) {
        //error check
        if(err) return callback(err);

        //array to store files
        const fileArray = [];
        for(i = 0; i<list.length; i++){
            //check if files have the same extension and add to array
            if(path.extname(list[i]) == '.' + extension){
                fileArray.push(list[i]);
            }
        }
        //return files
        callback(null, fileArray);
    });
}