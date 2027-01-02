//  JavaScript Practice Task – Beginner Friendly


// Q1. Create a function that returns the sum of two numbers.

// function add(a, b) {
//   let sum = 0
//   return sum = a + b
// }

// console.log(add(10, 20))








// Q2. Create a function that returns the square of a number.

// function square(a) {
//   let pwd = a * a
//   return pwd
// }

// console.log(square(10))










// Q3. Create a function that checks whether a number is Even or Odd.

// function evenOrOdd(a) {
//   if(a % 2 == 0){
//     return "Even"
//   } else {
//     return "Odd"
//   }
// }

// console.log(evenOrOdd(5))









// Q4. Create a function that returns the larger number among two numbers.

// function largeNumber(a, b) {
//   if(a > b){
//     return `A is greatest ${a}`
//   } else {
//     return `B is greatest ${b}`
//   }
// }

// console.log(largeNumber(10, 15))







// Q5. Create a function that checks if a person is eligible to vote.

// function isEligible(age) {
//   if(age >= 18){
//     return `Eligible for vote with age ${age}`
//   } else {
//     return `Not eligible for vote with age ${age}`
//   }
// }

// console.log(isEligible(25))















// Part 2: Loops

// Q6. Print numbers from 1 to 50 using a loop.

// for(let i = 1; i <= 50; i++){
//   console.log(i)
// }






// Q7. Print all even numbers between 1 and 100.

// for(let i = 1; i <= 100; i++){
//   if(i % 2 == 0){
//     console.log(i)
//   }
// }





// Q8. Find the sum of numbers from 1 to 100.

// let sum = 0
// for(let i = 1; i <= 100; i++){
//   sum = sum + i
// }
// console.log(sum)




// Q9. Print the multiplication table of a number.

// function printTable(table) {
//   let res = 0
//   for(let i = 1; i <= 10; i++){
//     res = `${table} * ${i} = ${table * i}`
//     console.log(res)
//   }
// }

// printTable(5)









// Q10. Count how many digits are present in a number.

// function countDigit(num) {
//   let count = 0

//   while(num > 0){
//     num = Math.floor(num / 10)
//     count++
//   }
//   return count
// }

// console.log(countDigit(123456))









// Q11. Reverse a string.

// function reverseString(str) {
//   let arr = str.split('').reverse().join('')
//   console.log(arr)
// }

// reverseString("hello")


// 2nd way

// function reverseString(str) {
//   let newStr = ""
//   for(let i = str.length -1; i >= 0; i--){
//     newStr = newStr + str[i]
//   }
//   return newStr
// }

// console.log(reverseString("hello"))






// Q12. Count vowels in a string.

// function countVowels(str) {
//   let count = 0
//   let vowels = 'aeiou'
//   for(let i = 0; i < str.length; i++){
//     if(vowels.includes(str[i])){
//       count++
//     }
//   }
//   return count
// }

// console.log(countVowels("javascript"))











// Q13. Check whether a string is a palindrome.

// let str = "meem"
// let isPlainddrome = false

// function checkPlaindrome(str) {
//   let rev = str.split('').reverse().join('')
  
//   if(str === rev){
//     isPlainddrome = true
//   } else {
//     isPlainddrome = false
//   }

//   return isPlainddrome
// }

// console.log(checkPlaindrome(str))








// Q14. Convert the first letter of every word to uppercase.

// let string = "This is a string"

// function converFirstChr(string) {
//   let words = string.split(' ')

//   for(let i = 0; i < words.length; i++){
//     let first = words[i][0].toUpperCase()
//     let remain = words[i].slice(1)
    
//     words[i] = first + remain
//   }
//   return words.join(' ')
// }


// console.log(converFirstChr(string))






// Part 4: Arrays

// Q16. Find the largest number in an array.

// let arr = [1, 2, 4, 7, 9, 0, 56]

// let max = Math.max(arr[0], arr[1])

// for(let  i = 0; i < arr.length; i++){
//   if(arr[i] > max){
//     max = arr[i]
//   }
// }

// console.log(max)











// Q17. Find the smallest number in an array.

// let arr = [1, 2, 4, 7, 9, 0, 56]

// function findSmallest(arr) {
//   let min = Math.min(arr[0], arr[1])
  
//   for(let i = 0; i < arr.length; i++){
//     if(arr[i] < min){
//     min = arr[i]
//   }
//   }
//   return min
// }

// console.log(findSmallest(arr))












// Q18. Find the sum of all array elements.

//  let arr = [1, 2, 3, 4, 5]

//  function countSum(arr) {
//   let sum = 0
//   for(let i = 0; i < arr.length;i++){
//     sum = sum + arr[i]
//   }
//   return sum
// }

// console.log(countSum(arr))














// Q19. Return only even numbers from an array.

// let arr = [1, 2, 3, 4, 5, 6]

// function returnEven(arr) {
//   let even = []
//   for(let i = 0; i < arr.length; i++){
//     if(arr[i] % 2 == 0){
//       even.push(arr[i])
//     }
//   }
//   return even
// }


// console.log(returnEven(arr))














// Q20. Remove duplicate values from an array.

// let arr = [1, 2, 3, 4, 5, 6, 2, 3, 1]


// function removeDuplicates(arr) {
//   let newArr = []
//   for(let i = 0; i < arr.length; i++){
//     if(!newArr.includes(arr[i])){
//       newArr.push(arr[i])
//     }
//   }
//   return newArr
// }

// console.log(removeDuplicates(arr))









// Build a Student Marks Calculator.

// let marks = [50, 60, 70, 80, 90]
// function calculator(marks) {
  
//   let total = 0
//   let highest = marks[0]
//   let lowest = marks[0]
//   let average = 0

//   for(let i = 0 ;i < marks.length; i++){
//     total = total + marks[i]

//     if(marks[i] > highest){
//       highest = marks[i]
//     } 
//     if(marks[i] < lowest){
//       lowest = marks[i]
//     }

//     average = total / marks.length
//   }

//   return {
//     highestMarks : highest, 
//     lowestMarks : lowest, 
//     averageMarks : average, 
//     totalMarks : total
//   }
// }

// console.log(calculator(marks))














// --------------complete-----------------