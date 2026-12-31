function factorial(num){
    return num === 1 ? 1 : num * factorial(num - 1)
}

function strongNumber(num){
    let sum = 0
    let orgNum = num
    while(num > 0){
        let digit = num % 10
        sum += factorial(digit)
        num = Math.floor(num / 10)
    }

    return sum === orgNum
}

console.log(strongNumber(145));