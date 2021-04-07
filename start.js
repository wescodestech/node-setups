const hw = require("./HelloWorld/helloWorld");
const readline = require("readline");
const axios = require("axios");

async function run() {
    // test module requires
    console.log(hw.helloWorld("hello world!"));

    // test API request
    await axios.get("http://localhost:3000/test").then(function response(res) {
        console.log(res.data);
    });

    // test readline
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    // testing class requires
    var myclass = new hw.testClass("my name", "is wes");
    console.log(myclass.concat());

    rl.question("Input a string...", (string) => {
        console.log(`${hw.helloWorld(string)}`);
        rl.close();
    });
}

run();
