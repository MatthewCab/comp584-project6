
// for loop that goes through arguments starting at index 2 to calculate sum
// since indexes 0 and 1 are node and folder path
let sum = 0;
for(i = 2; i<process.argv.length; i++){
    sum += Number(process.argv[i]);
}

console.log(sum);