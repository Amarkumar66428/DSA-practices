// move all 0 value to the end of the array

// let arr = [1, 0, 2, 0, 3, 0, 4, 0];

// arr.sort((a, b) => a - b);

// if (arr[0] === 0) {
//   let count = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === 0) {
//       count++;
//     }
//   }
//   let b = arr.splice(0, count);

//   console.log([...arr, ...b]);
// }

// optimize
// let index = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] !== 0) {
//     console.log("index: ", index);
//     console.log("arr[i]: ", arr[i]);
//     arr[index] = arr[i];
//     index++;
//   }
// }

// while (index < arr.length) {
//   arr[index] = 0;
//   index++;
// }

// console.log(arr);

// const factorial = (n) => {
//   if (n === 1) return 1;
//   return n * factorial(n - 1);
// };

// console.log(factorial(3));

// sum of array
let arr = [1,33,55,3,2]

let sum = 0
for(const n of arr){
    sum += n
}

console.log(sum)