// Brute Force
// function index(nums = []){
    // let max = -Infinity;
//     for(let i = 0; i < nums?.length; i++){
//         let sum = 0;
//         for(let j = i; j < nums?.length; j++){
//             sum += nums[j]
//             max = Math.max(sum, max)
//         }
//     }

//     return max
// }

// function index(nums){
//     let sum = 0;
//     let max = -Infinity;
//     for(let num of nums){
//         sum += num
//         max = Math.max(sum, max)
//         if(sum < 0){
//             sum = 0
//         }
//     }

//     return max
// }

// console.log(index([-5, -2, -7]));