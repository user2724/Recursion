function fibs2(length) {
    if (length <= 0 ) { return []}
    if (length === 1) { return [0]}
    array = [0, 1]
for (let i = 2; i < length; i++) {
    array.push((array.at(-1) + array.at(-2)))

}

return array
}
console.log(fibs2(10))


let arr = [0, 1]
function fibsRec(amount) {
    
    if (arr.length === amount) {        
        return arr
    } else {
       // Code Here
       arr.push((arr.at(-1) + arr.at(-2)))
       return fibsRec(amount)
       
    }

}

console.log(fibsRec2(10))