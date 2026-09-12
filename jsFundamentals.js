// Objects
const user = {
  name: "xyz",
  role: "admin",
  age: 24
};

// Map is built in key value pair collection where the key can be any kind of the type
const userMap = new Map()
 
let a = userMap.set('a', 10)
console.log('userMap: ', userMap, a);

let b = userMap.get("a")
console.log('b: ', b, userMap);

let c = userMap.has('a')
console.log('c: ', c, userMap);

let d = userMap.delete('a')
console.log('d: ', d, userMap);