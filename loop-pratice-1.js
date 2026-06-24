const nested = [1, [2, [3, [4, [5]]]]];

function flattenDeep(arr) {

    let stack = [arr];
    let output = [];

    while (stack.length > 0) {
        let value = stack.pop();

        if (Array.isArray(value)) {
            for (let i = value.length - 1; i >= 0; i--) {
                stack.push(value[i]);
            }
        } 
        else {
            output.push(value);
        }
    }
   return output;
}
console.log(flattenDeep(nested));