function rotateByK(arr, k){
    let n = arr.length

    if(n === 0) return arr

    k = k % n
    function reverse(start, last){
        while(start < last){
            [arr[start], arr[last]] = [arr[last], arr[start]]

            start++
            last--
        }
    }

    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)

    return arr
}

console.log(rotateByK([1, 2, 3, 4, 5, 6, 7], 9));