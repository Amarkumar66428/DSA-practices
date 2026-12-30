function armstrong(num){
    let digits = String(num)
    let power = digits.length
    let sum = 0
    for(let digit of digits){
        sum += Number(digit) ** power
    }
    return sum === num
}

console.log(armstrong(1634));