// cude
// const cube = (n) => {
//     let s = '';
//     for(let i = 0; i < n; i++){
//         for(let j = 0; j < n; j++){
//             s += ' *'
//         }
//         if(i < n - 1){
//             s += '\n'
//         }
//     }
//     return s
// }

// console.log(cube(5));


// left angle triangle
// const leftAngle = (n) => {
//     let s = ''
//     for(let i = 0; i < n; i++){
//         for(let j = 0; j <= i; j++){
//             s += ' *'
//         }
//         if(i < n - 1){
//             s += '\n'
//         }
//     }

//     return s
// }

// console.log(leftAngle(5));


// right angle triangle

// const rightAngle = (n) => {
//     let s = ''
//     for(let i = 0; i < n; i++){
//         for(let j = n - 1; j > i;j--){
//             s += '  '
//         }
//         for(let k = 0; k <= i;k++){
//             s += ' *'
//         }
//         if(i < n - 1){
//             s += '\n'
//         }
//     }
//     return s
// }

// console.log(rightAngle(5));

// up-side down right angle triangle

// const upRightTriangle = (n) => {
//     let s = ""
//     for(let i = 0; i < n; i++){
//         s += "* ".repeat(n - i);
        
//         if(i < n - 1){
//             s += '\n'
//         }
//     }
    
//     return s
// }
// console.log(upRightTriangle(5));

// inverse left angleTriangle

// const inverseLeftAngle = (n) => {
//     let s = ""
//     for(let i = 0; i < n; i++){
//         s += "  ".repeat(i)
//         s += "* ".repeat(n - i)

//         if(i < n - 1){
//             s += "\n"
//         }
//     }

//     return s
// }

// console.log(inverseLeftAngle(5));

// const rightAngle = (n) => {
//     let result = "";

//     for (let i = 1; i <= n; i++) {
//         result += " ".repeat(n - i);
//         result += "* ".repeat(i).trimEnd();

//         if (i < n) {
//             result += "\n";
//         }
//     }

//     return result;
// };

// console.log(rightAngle(5));

// hollow square

// const hollowSquare = (n) => {
//     let s = ""
//     for(let i = 0; i < n; i++){
//         for(let j = 0; j < n; j++){
//             if(i == 0 || i === n - 1){
//                 s += '* '
//             }else if(j === 0 || j === n - 1){
//                 s += '* '
//             }else{
//                 s += '  '
//             }
//         }
//         if(i < n -1){
//             s+="\n"
//         }
//     }

//     return s
// }

// console.log(hollowSquare(5));