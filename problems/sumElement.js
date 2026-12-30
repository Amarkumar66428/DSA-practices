function sum(arr = []){
    return arr.reduce((a, b) =>  a += b, 0)

}

console.log(sum([1,3,4,5]));