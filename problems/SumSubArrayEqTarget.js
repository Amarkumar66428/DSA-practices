function bruteForce(arr = [], target){
    let array = []
    for(let i = 0; i < arr?.length; i++){
        let sum = 0
        for(let j = i; j < arr?.length; j++ ){
            sum += arr[j]

            if(sum === target){
                array.push(arr.slice(i, j + 1))
            }
        }
    }

    console.log(array)
}

bruteForce([1, 2, 3, 1, 2], 3)