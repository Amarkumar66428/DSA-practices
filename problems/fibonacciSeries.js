// function fibonacciSeries(l = 5){
//     let a = [0, 1]

//     for(let i = 1; i < l - 1; i++){
//         let b =  a[i] + a[i - 1]
//         a.push(b)
//     }

//     return a
// }

// console.log(fibonacciSeries(5));

// function fibonacciSeries(l = 5){
//     let a = 0, b = 1
//     let result = []
//     for(let i = 0; i < l; i++){
//         result.push(a)
//         let next = a + b
//         a = b
//         b = next
//     }

//     return result
// }

// console.log(fibonacciSeries(8));

// function fibonacciSeries(l){
//     let a = 0, b = 1
//     let result = []

//     for(let i = 0; i < l; i++){
//         result.push(a);
//        [a, b] = [b, a + b];
//     }

//     return result
// }

// console.log(fibonacciSeries(8));

// function fibonacciSeries(n) {
//   let a = 0,
//     b = 1;
//   let result = [];

//   while (n > 0) {
//     result.push(a);
//     [a, b] = [b, a + b];
//     n--;
//   }
//   return result;
// }

// console.log(fibonacciSeries(8));


// recursion
function recursion(n, a = 0, b = 1){
    if(n <= 0) return []

    return [a, ...recursion(n - 1, b, a + b)]
}


console.log(recursion(5));