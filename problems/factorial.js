// function factorial(n){
//     return n === 1 ? 1 : n * factorial(n - 1)
// }

// console.log(factorial(5));

function factorial(n){
    if(n === 0) return 1

    let result = 1
    for(let i = 1; i <= n; i++){
        result *= i
    }

    return result
}

console.log(factorial(5));