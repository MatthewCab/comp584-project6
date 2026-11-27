const mymodule = require('./mymodule.js');

//call mymodule.js
mymodule(process.argv[2], process.argv[3], function (err, list) {
    //error check
    if (err) {
        console.log(err);
        return;
    }

    //print file names
    list.forEach(function (file) {
        console.log(file);
    });
});