const gcm = (a, b) => {
    while(b !== 0){
        let temp = b;
        b = a % b;
        a = temp
    }

    return a
}

function lcm(a,b){
    return a * b / gcm(a, b)
}

console.log(lcm(4, 6));