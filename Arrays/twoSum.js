function index(arr = [], target){
    let map = {}
    for(let i = 0; i < arr?.length; i++){
        let needed = target - arr[i]

        if(map[needed]){
            return [map[needed], i ]
        }

        map[arr[i]] = i
    }

    return null
}

console.log(index([1, 2, 5, 4, 3], 11));