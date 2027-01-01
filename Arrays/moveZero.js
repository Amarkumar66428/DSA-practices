// function index(arr = []){
//     let l = arr?.length
//     let result = []
//     for(let i = 0; i < l; i++){
//         if(arr[i] !== 0){
//             result.push(arr[i])
//         }
//     }

//     while(result?.length < l){
//         result.push(0)
//     }

//     return result
// }

// function index(arr = []) {
//   let i = 0;
//   let j = arr?.length - 1;
//   while (i < j) {
//     if (arr[i] === 0) {
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//       j--;
//     } else {
//       i++;
//     }
//   }

//   return arr;
// }

// function index(arr = []){
//     let j = 0
//     for(let num of arr){
//         if(num !== 0){
//             console.log("as",arr);
//             arr[j++] = num
//         }
//     }

//     while(j < arr?.length){
//         arr[j++] = 0
//     }

//     return arr
// }

// console.log(index([1, 0, 4, 0, 6, 0,5,0,4,4]));
