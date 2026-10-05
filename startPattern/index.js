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

const rightAngle = (n) => {
    let s = ''
    for(let i = 0; i < n; i++){
        for(let j = n - 1; j > i;j--){
            s += '  '
        }
        for(let k = 0; k <= i;k++){
            s += ' *'
        }
        if(i < n - 1){
            s += '\n'
        }
    }
    return s
}

console.log(rightAngle(5));