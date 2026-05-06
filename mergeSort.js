function mergeSort(array) {
    const isAscending = (arr) => arr.every((val, i) => i === 0 || arr[i - 1] <= val); // checks if a given array is in ascending order
if (isAscending(array) == true) {
    return array
} else {
    // Code Here
   array.sort((a, b) => a - b)
   return mergeSort(array)
}
}

console.log(mergeSort([105, 79, 100, 110]))