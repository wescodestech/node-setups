const hw = require("./HelloWorld/helloWorld");
const readline = require("readline");

console.log(hw.helloWorld("hello world!"));

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Input a string...", (string) => {
    console.log(`${hw.helloWorld(string)}`);
    rl.close();
});
