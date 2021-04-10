const hw = require("./HelloWorld/helloWorld");
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function promptUser(question) {
    return new Promise((resolve, reject) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function run() {
    // test module requires
    console.log(hw.helloWorld("hello world!"));

    const input = await promptUser("Input a string...\n");
    console.log(hw.helloWorld(input));

    rl.close();
}

run();
