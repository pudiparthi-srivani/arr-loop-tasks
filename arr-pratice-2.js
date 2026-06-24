let arr = [1, 2, 3, 0, 3];
let k = 3;

function subarraySum(arr, k) {

    let output = [];

    for (let i = 0; i < arr.length; i++) {

        let sum = 0;

        for (let j = i; j < arr.length; j++) {

            sum = sum + arr[j];

            if (sum === k) {

                let subArray = [];

                for (let m = i; m <= j; m++) {
                    subArray.push(arr[m]);
                }

                output.push(subArray);
            }
        }
    }

    return output;
}



console.log(subarraySum(arr, k));