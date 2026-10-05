// Maximum sum of subarray of size k
let arr = [1, 2, 3, 4, 5]
let k = 2

const maxiSum = () => {
    let current = 0
    for(let i = 0; i < k; i++){
        current += arr[i]
    }

    let max = current
    for(let j = 1; j < arr?.length - k; j++){
        current += arr[j + k] - arr[j - 1]  

        console.log(arr[j + k], arr[j - 1]);
        if(current > max){
            max = current
        }
    }

    return max
}

console.log(maxiSum());