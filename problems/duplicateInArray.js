function duplicate(arr){
    let map = {}
    let result = []
    for(let i = 0; i < arr?.length; i++){
        map[arr[i]] = (map[arr[i]] || 0) + 1
        if(map[arr[i]] >= 2){
            result.push(arr[i])
        }
    }

    return result
}

console.log(duplicate([1,3,4,5,5]));