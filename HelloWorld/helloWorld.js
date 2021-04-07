function helloWorld(input) {
    return input.toUpperCase();
}

class testClass {
    constructor(var1, var2) {
        this.var1 = var1;
        this.var2 = var2;
    }

    concat() {
        return `${this.var1} ${this.var2}`;
    }
}

module.exports.helloWorld = helloWorld;
module.exports.testClass = testClass;
