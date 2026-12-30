function removeDuplicate(arr){
    // return [...new Set(arr)]
    let result = []

    for(let i = 0; i < arr.length; i++){
        if(result?.indexOf(arr[i]) === -1){
            result.push(arr[i])
        }
    }

    return result
}

console.log(removeDuplicate([1,2,3,4,3,4,6, 5, 6]));