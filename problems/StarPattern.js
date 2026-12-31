// * * * * * 
// * * * * * 
// * * * * * 
// * * * * * 
// * * * * *
// function star1(n){
//     let str = ''
//     for(let i = 0; i < n; i++){
//         for(let j = 0; j < n; j++){
//             str += "* "
//         }
//         if(i !== n - 1) str += "\n"
//     }

//     return str
// }

// console.log(star1(5));

// * 
// * * 
// * * * 
// * * * * 
// * * * * *

// function star2(n = 5){
//     let str = ""
//     for(let i = 0; i < n; i++){
//         for(let j = 0; j <= i; j++){
//             str += "* "
//         }
//         if(i !== n - 1) str += "\n"
//     }
//     return str
// }

// console.log(star2());

//     * 
//    * * 
//   * * * 
//  * * * * 
// * * * * * 
// function star3(n = 5){
//     let str = ""
//     for(let i = 1; i <= n; i++){
//         for(let j = n; j > i ; j--){
//             str += " "
//         }
//         for(let k = 1; k <= i; k++){
//             str += "* "
//         }
//         if(i !== n) str += '\n'
//     }

//     return str
// }

// console.log(star3());


// * * * * * 
//  * * * * 
//   * * * 
//    * * 
//     * 
// function star4(n = 5){
//     let str = ''
//     for(let i = 1; i <= n; i++){
//         for(let j = 2; j <= i; j++){
//             str += " "
//         }
//         for(let k = n; k >= i; k--){
//             str += "* "
//         }
//         if(i !== n) str += '\n' 
//     }

//     return str
// }

// console.log(star4());

//     A
//    BCD
//   EFGHI
//  JKLMNOP
// QRSTUVWXY
// function pyramid(n) {
//     let alphaCount = 65
//     for (let i = 1; i <= n; i++) {
//         let row = "";

//         for (let j = 1; j <= n - i; j++) {
//             row += " ";
//         }

//         for (let j = 1; j <= 2 * i - 1; j++) {
//             row += String.fromCharCode(alphaCount);
//             alphaCount++
//         }

//         console.log(row);
//     }
// }

// pyramid(5);

function pascalNumberPyramid(n){
    for(let i = 0; i < n; i++){
        let num = 1
        let row = ""
        for(let j = 0; j <= i; j++){
            row += num + ' '
            num = num * (i - j) / (j + 1)
        }

        console.log(" ".repeat(n - i) + row)
    }
}

console.log(pascalNumberPyramid(5));