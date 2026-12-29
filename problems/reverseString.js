// function reverseStr(str = ''){
//     let result = ''
//     for(let i = str?.length - 1; i >= 0; i--){
//         result += str[i]
//     }

//     return result
// }

// console.log(reverseStr('test'))

function reverseStr(str = ''){
    return str?.split('')?.reverse()?.join('')
}

console.log(reverseStr('test'))

