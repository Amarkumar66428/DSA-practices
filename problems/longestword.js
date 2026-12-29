function longestWord(str = ""){
    let string = str?.split(' ')
    let longest = ''
    for(let word of string){
        if(word?.length > longest?.length){
            longest = word
        }
    }

    return longest
}

console.log(longestWord("Javascript is a versatile programming language"))