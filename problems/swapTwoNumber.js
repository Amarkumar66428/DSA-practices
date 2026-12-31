function swapNumber(a,b){
    a ^= b
    b ^= a
    a ^= b

    return  `a = ${a}, b = ${b}`
}

console.log(swapNumber(10, 5));

function swapNumber(a,b){
    [a, b] = [b, a]

    return  `a = ${a}, b = ${b}`
}

console.log(swapNumber(10, 5));