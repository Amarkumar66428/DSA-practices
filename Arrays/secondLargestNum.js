// function index(arr){
//     let largest = -Infinity
//     let second = -Infinity
//     for(let num of arr){
//         if(num > largest){
//             second = largest
//             largest = num
//         }else if(num > second && num !== largest){
//             second = num
//         }
//     }

//     return second === -Infinity ? null : second
// }

// console.log(index([12,34,11,43,32,54]));


// function index(arr = []){
//     for(let i = 0; i < arr?.length; i++){
//         let isSwap = false
//         for(let j = 0; j < arr?.length - i - 1; j++){
//             if(arr[j] > arr[j + 1]){
//                 [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
//                 isSwap = true
//             }
//         }
//         if(!isSwap) return arr?.[arr?.length - 2]
//     }
// }

// console.log(index([12,13,14]));