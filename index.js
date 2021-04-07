const hw = require("./HelloWorld/helloWorld");
const readline = require("readline");

console.log(hw.helloWorld("hello world!"));

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// testing classes
var myclass = new hw.testClass("my name", "is wes");
console.log(myclass.concat);

rl.question("Input a string...", (string) => {
    console.log(`${hw.helloWorld(string)}`);
    rl.close();
});
