const fs = require('fs')

//read file and use callBack for error checks
fs.readFile(process.argv[2], function callBack(err, data) {
  //buffer to string
  const str = data.toString();
  //count number of new lines by splitting every \n
  const newLines = str.split('\n');
  //take into account that this method provides one more element than the number of new lines
  console.log(newLines.length-1);
});