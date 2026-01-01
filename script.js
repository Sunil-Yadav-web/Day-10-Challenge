const maxMinElementInput = document.querySelector('.max-min-element')
const maxMinElementOutput = document.querySelector('.max-min-element-output')
const reverseArrayInput = document.querySelector('.reverse-array')
const reverseArrayOutput = document.querySelector('.reverse-array-output')
const sortedArrayInput = document.querySelector('.sorted-array')
const sortedArrayOutput = document.querySelector('.sorted-array-output')
const removeDuplicateArrayInput = document.querySelector('.remove-dup-array')
const removeDuplicateArrayOutput = document.querySelector(
  '.remove-dup-array-output'
)
const mergeTwoArrayInput = document.querySelector('.merge-two-array')
const mergeTwoArray2Input = document.querySelector('.merge-two-array2')
const mergeTwoArrayOutput = document.querySelector('.merge-two-array-output')
const secLongestElementInput = document.querySelector('.second-largest-el')
const secLongestElementOutput = document.querySelector(
  '.second-largest-el-output'
)
const rotateArrayInput = document.querySelector('.rotate-array')
const rotateArray2Input = document.querySelector('.rotate-array2')
const rotateArrayOutput = document.querySelector('.rotate-array-output')
const twoEqualArrayInput = document.querySelector('.two-equal-array')
const twoEqualArray2Input = document.querySelector('.two-equal-array2')
const twoEqualArrayOutput = document.querySelector('.two-equal-array-output')
const countEvenOddNumInput = document.querySelector('.count-even-odd-num')
const countEvenOddNumOutput = document.querySelector('.count-even-odd-num-output')
const equalToTargetInput = document.querySelector('.equal-to-target')
const equalToTarget2Input = document.querySelector('.equal-to-target2')
const equalToTargetOutput = document.querySelector('.equal-to-target-output')
const leftShiftElInput = document.querySelector('.left-shift-element')
const leftShiftElOutput = document.querySelector('.left-shift-element-output')
const countElementArrayInput = document.querySelector('.element-count-array')
const countElementArray2Input = document.querySelector('.element-count-array2')
const countElementArrayOutput = document.querySelector('.element-count-array-output')




function maxMinElement(input) {
  const arrayMaxMin = input.trim().split(' ')
  const maxValue = Math.max(...arrayMaxMin)
  const minValue = Math.min(...arrayMaxMin)
  maxMinElementOutput.innerHTML = `Max:${maxValue} Min:${minValue}`
}

maxMinElementInput.addEventListener('input', (e) => {
  maxMinElement(e.target.value)
})

function reverseArray(input) {
  const array = input.split(' ')
  let array2 = []
  for (let i = array.length - 1; i >= 0; i--) {
    if (array[i] !== '') {
      array2.push(array[i])
    }
  }
  reverseArrayOutput.innerHTML = array2
}

reverseArrayInput.addEventListener('input', (e) => {
  reverseArray(e.target.value)
})

function checkSortedArray(input) {
  if(!input){
    sortedArrayOutput.innerHTML = ''
    return
  }
  let array = input.split(' ').map(Number)
  let isSort = true
  for (let i = 0; i < array.length; i++) {
    if (array[i] !== 0) {
      if (array[i] < array[i - 1]) {
        isSort = false
        break
      }
    }
  }
  sortedArrayOutput.innerHTML = `${isSort ? 'Sorted' : 'Not Sorted'}`
}

sortedArrayInput.addEventListener('input', (e) => {
  checkSortedArray(e.target.value)
})

function removeDuplicateArray(input) {
  let array = input.trim().split(' ')
  let result = array.filter((num, index) => {
    return array.indexOf(num) === index
  })
  removeDuplicateArrayOutput.innerHTML = result
}

removeDuplicateArrayInput.addEventListener('input', (e) => {
  removeDuplicateArray(e.target.value)
})

function mergeTwoArray(str1, str2) {
  let array1 = str1.split(' ')
  let array2 = str2.split(' ')
  let newArray = []
  for (let el of array1) {
    if (el !== '') {
      newArray.push(el)
    }
  }
  for (let el of array2) {
    if (el !== '') {
      newArray.push(el)
    }
  }
  mergeTwoArrayOutput.innerHTML = newArray
}

mergeTwoArrayInput.addEventListener('input', () => {
  mergeTwoArray(mergeTwoArrayInput.value, mergeTwoArray2Input.value)
})

mergeTwoArray2Input.addEventListener('input', () => {
  mergeTwoArray(mergeTwoArrayInput.value, mergeTwoArray2Input.value)
})

function secondLongestEl(input) {
  let arr = input.split(' ')
  if (arr.length < 2) {
    secLongestElementOutput.innerHTML = 'Please enter at least two number'
    return
  }
  let largest = -Infinity
  let second = -Infinity

  for (let num of arr) {
    if (num > largest) {
      second = largest
      largest = num
    } else if (num > second && num !== largest) {
      second = num
    }
  }

  secLongestElementOutput.innerHTML = `${
    second === -Infinity ? 'not same number' : second
  }`
}

secLongestElementInput.addEventListener('input', (e) => {
  secondLongestEl(e.target.value)
})

function rotateArrayByk(input, k) {

    let arr = input.trim().split(' ')
     let n = arr.length
    k = k % n
    let rotateK =  arr.slice(n - k).concat(arr.slice(0, n - k))
    rotateArrayOutput.innerHTML = rotateK
}

rotateArrayInput.addEventListener('input', () => {
  rotateArrayByk(rotateArrayInput.value, rotateArray2Input.value)
})

rotateArray2Input.addEventListener('input', () => {
  rotateArrayByk(rotateArrayInput.value, rotateArray2Input.value)
})


function twoEqualArray(arr1, arr2) {
    let firstArray = arr1.trim().split(' ')
    let secondArray = arr2.trim().split(' ')
    let isEqual = true
    if (firstArray.length !== secondArray.length) {
        isEqual = false
    }
    for(let i = 0; i < firstArray.length; i++) {
        if(firstArray[i] !== secondArray[i]) {
            isEqual = false
        } 
    }
    twoEqualArrayOutput.innerHTML = `${isEqual ?'Equal':'Not Equal'}`
}

twoEqualArrayInput.addEventListener('input', () => {
  twoEqualArray(twoEqualArrayInput.value, twoEqualArray2Input.value)
})

twoEqualArray2Input.addEventListener('input', () => {
  twoEqualArray(twoEqualArrayInput.value, twoEqualArray2Input.value)
})


function countEvenOdd(input){
    const arr = input.trim().split(' ')
    let evenCount = 0
    let oddCount = 0
    for(let el of arr) {
     if(el > 1) {
       if(el % 2 === 0) {
        evenCount++
      } else {
        oddCount++
      }
     }
    }
    countEvenOddNumOutput.innerHTML = `Even:${evenCount} Odd:${oddCount}`
}

countEvenOddNumInput.addEventListener('input',(e) => {
  countEvenOdd(e.target.value)
})


function equalToTarget(str1, target) {
  let arr = str1.trim().split(' ').sort((a, b) => a - b)
    let left = 0, right = arr.length - 1;
    let result = [];

    while (left < right) {
        let sum = +arr[left] + +arr[right];

        if (sum === +target) {
            result.push([arr[left], arr[right]]);
            left++;
            right--;
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
   equalToTargetOutput.innerHTML = `${result.map(p => `(${p[0]},${p[1]})`).join(', ')}`  
}

equalToTargetInput.addEventListener('input', () => {
  equalToTarget(equalToTargetInput.value, equalToTarget2Input.value)
})

equalToTarget2Input.addEventListener('input', () => {
  equalToTarget(equalToTargetInput.value, equalToTarget2Input.value)
})


function leftShiftElement(input){
    const arr = input.trim().split(' ')
    let firstEl = arr[0]
    for(let i = 0; i < arr.length; i++){
      arr[i] = arr[i + 1]
    }
    arr[arr.length -1] = firstEl
    leftShiftElOutput.innerHTML = arr
}

leftShiftElInput.addEventListener('input',(e) => {
  leftShiftElement(e.target.value)
})

function countElementArray(input , element){
    const arr = input.trim().split(' ')
    let elObj = {}
    for(let el of arr){
        elObj[el] = (elObj[el] || 0) + 1
    }
    countElementArrayOutput.innerHTML = `${elObj[element] || 0}`
}

countElementArrayInput.addEventListener('input', () => {
  countElementArray(countElementArrayInput.value, countElementArray2Input.value)
})

countElementArray2Input.addEventListener('input', () => {
  countElementArray(countElementArrayInput.value, countElementArray2Input.value)
})