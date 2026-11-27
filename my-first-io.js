const fs = require('fs')

//read file
const buf = fs.readFileSync(process.argv[2]);
//buffer to string
const str = buf.toString();
//count number of new lines by splitting every \n
const newLines = str.split('\n');
//take into account that this method provides one more element than the number of new lines
console.log(newLines.length-1);
