module.exports = {
    helloWorld: function (input) {
        return input.toUpperCase();
    },
    testClass: class {
        constructor(var1, var2) {
            this.var1 = var1;
            this.var2 = var2;
        }

        get concat() {
            return `${this.var1} ${this.var2}`;
        }
    }
};
