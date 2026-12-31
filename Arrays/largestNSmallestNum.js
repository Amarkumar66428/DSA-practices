let arr = [1, 3, 4 ,7,2,8]

function index(){
    let large = arr[0]
    let small = arr[0]
    for(let i = 0; i < arr?.length; i++){
        if(arr[i] > large) large = arr[i]
        else if(arr[i] < small) small = arr[i]
    }

    return [large, small]
}

console.log(index());