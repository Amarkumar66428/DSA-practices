// function merge(arr1, arr2) {
//   let i = 0;
//   let j = 0;
//   let result = [];

//   while (arr1?.length > i && arr2?.length > j) {
//     if (arr1[i] <= arr2[j]) {
//       result?.push(arr1[i]);
//       i++;
//     }
//      else {
//       result.push(arr2[j]);
//       j++;
//     }
//   }

//   while (i < arr1?.length) {
//     result.push(arr1[i++]);
//   }

//   while (j < arr2?.length) {
//     result.push(arr2[j++]);
//   }

//   return result;
// }

// function merge(arr1, arr2){
//     return [...arr1, ...arr2]?.sort((a,b) => a - b)
// }

console.log(merge([1, 3, 5, 7], [2, 4, 6]));
