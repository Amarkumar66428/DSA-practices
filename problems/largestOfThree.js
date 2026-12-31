function largestOfThree(num){
    let max = 0
    while(num > 0){
        let current = num % 10
        if(current > max) max = current
        num = Math.floor(num / 10)
    }

    return max
}

console.log(largestOfThree(4362));