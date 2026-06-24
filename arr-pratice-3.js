Array.prototype.myReduce = function (fn, init) {

    let output = init;

    for (let i = 0; i < this.length; i++) {
        output = fn(output, this[i]);
    }

    return output;
};

let ans = [1, 2, 3].myReduce(function (acc, x) {
    return acc + x;
}, 0);

console.log(ans);