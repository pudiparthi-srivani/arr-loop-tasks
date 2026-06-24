const people = [
    { name: "Ali", city: "HYD" },
    { name: "Sara", city: "MUM" },
    { name: "Raj", city: "HYD" }
];

function  groupBy(arr, key){
    let result = {};

    for (let i = 0; i < arr.length; i++) {

        let value = arr[i][key];

        if (!result[value]) {
            result[value] = [];
        }
       
        result[value].push(arr[i]);
        
    }

    return result;
}
console.log(groupBy(people,"city"));
