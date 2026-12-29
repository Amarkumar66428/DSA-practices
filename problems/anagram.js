// function anagram(str = '', str2 = ''){
//     let sort1 = str?.split('')?.sort()?.join('')
//     let sort2 = str2?.split('')?.sort()?.join('')

//     return sort1 === sort2
// }
// console.log('anagram: ', anagram("silent", "listen"));

// function anagram(str = '', str2 = ''){
//     let map = {}

//     for(let char of str){
//         map[char] = (str[char] || 0) + 1 
//     }

//     for(let char of str2){
//         if(!map[char]){
//             return false
//         }

//         map[char]--
//     }

//     return true
// }
// console.log('anagram: ', anagram("silent", "listen"));