let a = [1, 2, 3, 4];

// Insertion
// add new element in the array of number
let b = a.push(5);
console.log(b);

// add element at the starting of the array and move rest element 1 step ahead or to the next index return the length of array after adding new element
let d = a.unshift(6);
console.log(d, a);

// at any specific position
a.splice(2, 1, "test");
console.log("z: ", a);

//Deletion
// pop out the last element and return that popped element
let c = a.pop();
console.log(c, a);

// remove the first element from the array and also return that removed element
let e = a.shift();
console.log("e", e, a);

let bat = [1, 2, 3, 4];

// remove at any specific position
bat.splice(2, 0);
console.log("bat", bat); 

// it provides the total number of element present in a array
let f = a.length;
console.log("f", f);

// to extract the any element from the array by their index which is in form of 0,1,2,3,4
let g = a[1]; // it gives element present at the 1 index
console.log("g", g);

// it return the values from index 1 upto 2 means from 1 to before 2 index value, last value is excluded
let h = a.slice(1, 2);
console.log(h);

// minus represents starting from the last element how many last element needed
let i = a.slice(-2);
console.log("i: ", i, a);

// it works like slice but it also made changes to original array
let j = a.splice(1, 2);
console.log("j: ", j, a);

let k = a.splice(-1);
console.log("k: ", k, a);
