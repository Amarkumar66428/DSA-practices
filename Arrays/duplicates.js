// function index(arr = []){
//     let result = [];
//     for(let i = 0; i < arr?.length; i++){
//         for(let j = i + 1; j < arr?.length; j++){
//             if(arr[i] === arr[j] && !result?.includes(arr[i])){
//                 result.push(arr[i])
//                 break;
//             }
//         }
//     }
//     return result
// }

// function index(arr){
//     let map = {}
//     let duplicates = []
//     for(let num of arr){
//         map[num] = (map[num] || 0) + 1

//         if(map[num] > 1){
//             duplicates.push(num)
//         }
//     }

//     return duplicates
// }

// function index(arr){
//     let seen = new Set()
//     let dup = new Set()
//     for(let num of arr){
//         if(seen.has(num)){
//             dup.add(num)
//         }else{
//             seen.add(num)
//         }
//     }

//     return dup
// }

// function index(arr = []){
//     return [...new Set(arr?.filter((num, i) => arr?.indexOf(num) !== i))]
// }

console.log(index([12,34,34,2,2,1,5,6, 6]));