// -----------LEVEL 1 Started---- 


// 1. Check whether a number is positive, negative, or zero.

// let num = -10

// if(num > 0){
//   console.log("Positive", num)
// } else if(num < 0) {
//   console.log("Negative", num)
// } else{
//   console.log("Zero", num)
// }




// 2. Find the largest among three numbers.

// let num1 = 10
// let num2 = 1
// let num3 = 500


// if(num1 > num2 && num1 > num3){
//   console.log("num1 is greatest", num1)
// } else if(num2 > num3){
//   console.log("num2 is greatest", num2) 
// } else {
//   console.log("num3 is grestest", num3)
// }





// 3. Check whether a year is a leap year.


// let year = 2020

// if(year % 400 === 0 || year % 4 === 0 && year % 100 !== 0){
//   console.log("Leap year")
// } else {
//   console.log("Not a leap year")
// }





// 4. Check whether a number is divisible by both 3 and 5.

// let num = 9

// if(num % 3 === 0 && num % 5 === 0){
//   console.log("Divisible by both", num)
// } else {
//   console.log("Not divisible by both")
// }





// 5. Create a grading system based on marks.

// let marks = 50

// if(marks >= 90 && marks <= 100){
//   console.log("first division")
// } else if(marks <= 89 && marks >= 60){
//   console.log("Second devision")
// } else if(marks <= 59 && marks >= 50) {
//   console.log("Third deveion")
// } else {
//   console.log("Fail")
// }





// 6. Check whether a character is a vowel or consonant.

// let chr = "e"
// let vowels = "aeiou"

// if(chr === "a" ||
//   chr === "e" ||
//   chr === "i" ||
//   chr === "o" ||
//   chr === "u" 
// ) {
//   console.log("Vowel", chr)
// } else {
//   console.log("Constraint", chr)
// }



// using include

// let chr = "p"
// let vowels = "aeiou"

// if(vowels.includes(chr)){
//   console.log("Vlwel", chr)
// } else {
//   console.log("Constraint", chr)
// }




// 7. Validate username and password.

// let name = "khizra"
// let password = "test123"


// if(name === "khizra" && password === "test123"){
//   console.log("Authorized")
// } else {
//   console.log("Not Authorized")
// }




// 8. Print the day name based on a number (1–7).


// let day = 7

// switch (day){
//   case 1:
//   console.log("Monday")
//   break

//   case 2:
//   console.log("Tuesday")
//   break

//     case 3:
//   console.log("Wetnesday")
//   break

//   case  4:
//   console.log("Friday")
//   break

//     case 5:
//   console.log("Saturday")
//   break

//   case 6:
//   console.log("Sunday")
//   break

//   default: 
//   console.log("Holiday")
// }




// 9. Find the greater number between two values using a ternary operator.


// let num1 = 404
// let num2 = 44

// console.log(num1 > num2 ? "Num1 is greatest" : "Num2 is greatest")














// ---------------LEVEL 2 Started---- 


// 10. Calculate total marks and percentage of 5 subjects.


// let english = 70
// let hindi = 100
// let urdu = 98
// let science = 80
// let maths = 80

// let total = 0

// total = (english + hindi + urdu + science + maths)

// let percentage = (total / 500) * 100
// console.log("Total percentage", percentage)



// Another way

// function getPercentage(...sub) {
//   let total = sub.reduce((acc, curr)=> acc + curr)
  
//   let percentage = total / (sub.length * 100) * 100
//   console.log(percentage)
  
// }

// getPercentage(70, 80, 50)







// 11. Count characters in a sentence excluding spaces.



// let str = "This is a string"

// let count = 0
// for(let i = 0; i < str.length; i++){
//   if(str[i] !== " "){
//     count++
//   }
// }

// console.log(count)







// 12. Check whether a number lies between 10 and 50.

// let num = 40

// if(num > 10 && num < 50){
//   console.log("Number lies between 10 and 50")
// } else {
//   console.log("Not lies between 10 and 50")
// }







// 13. Check whether a person can drive based on age and license.


// let age = 19

// if(age >= 18 && age < 70){
//   console.log("Can drive", age)
// } else {
//   console.log("Cannot drive", age)
// }








// 14. Check whether a number is divisible by 2, 3, or both.

// let num = 15

// if(num % 2 == 0 && num % 3 == 0){
//   console.log("Num divisible by both")
// } else if(num % 2 == 0 || num % 3 == 0){
//   console.log("Num divisible by one only")
// } else {
//   console.log("Num cannot be divisible by both")
// }





// 15. Create a discount calculator.

// let price = 200
// let discount = "10%"

// function getDiscount(price) {
//   let payableAmount = (price * 10) / 100

//   let discountPrice = price  - payableAmount

//   return discountPrice
// }

// console.log(getDiscount(price))





// 16. Generate a random 4-digit OTP.

// function generateOtp() {
  
//   let otp = Math.floor(1000 + Math.random() * 9000)
//   return otp
// }

// console.log(generateOtp()
// )





// 17. Reverse a string.

// let str = "string"

// let newStr = ""
// for(let i = str.length-1; i >= 0; i--){
//   newStr = newStr + str[i]
// }

// console.log(newStr)




// 18. Check whether two strings are equal ignoring case.


// let str1 = "hello"
// let str2 = "HellO"

// if(str1.toLowerCase() === str2.toLowerCase()){
//   console.log("Both are equal")
// } else {
//   console.log("Both are not equal")
// }





// 19. Find whether a number is a 2-digit or 3-digit number.

// let num = 105


// if(num <= 99 && num > 9){
//   console.log("Num is 2 digit")
// } else if( num >= 100 && num <= 999){
//   console.log("num is 3 digit")
// } else {
//   console.log("out of range")
// }





// 20. Create a mini ATM balance checker.

// let bal = 25890
// let pin = 2532

// function checkBal(pin) {
//   if(pin === 2532){
//     console.log("Authorized, your bal is", bal)
//   } else {
//     console.log("Pin is not correct")
//   }
// }

// checkBal(pin)





// -------LEVEL 3 STARTED-------------

// 21. Create a function to check even/odd.

// function checkEvenOdd(num) {
//   if(num %2==0){
//     return `Even ${num}`
//   } else {
//     return `Odd ${num}`
//   }
// }


// console.log(checkEvenOdd(11))



// 22. Create a function that returns the greater number.

// let arr = [10, 11, 15, 80, 45, 0]

// function greaterNumber(arr) {
//   let max = arr[0]

//   for(let i = 0; i < arr.length; i++){
//     if(arr[i] > max){
//       max = arr[i]
//     }
//   }
//   return max
// }

// console.log(greaterNumber(arr))






// 23. Create a function to calculate rectangle area.

// function calculateRectangle(length, breth) {
//   let area = length * breth
//   return area
// }

// console.log(calculateRectangle(10, 4))






// 24. Create a function to check Adult/Minor.


// function checkAdul(age) {
//   if(age >= 18){
//     return `Adult ${age}`
//   } else {
//     return `Minor ${age}`
//   }
// }

// console.log(checkAdul(45))



// 25. Create a function to reverse a string.

// let str = "This is a string"
// let newStr = ""
// function reverseStr(str) {
//   for(let i = str.length-1; i >= 0; i--){
//     newStr = newStr + str[i]
//   }
//   console.log(newStr)
// }

// reverseStr(str)



// another approch
// let str = "string"

// function reverseStr(str) {
//   let reverse = str.split('').reverse().join('')
//   console.log(reverse)
// }

// reverseStr(str)




// 26. Create a function that accepts unlimited numbers and returns their sum.

// function getSum(...num) {
//   let sum = 0
  
//   for(let i = 0; i <num.length; i++){
//     sum = sum + num[i]
//   }
//   return sum
// }

// console.log(getSum(10, 20, 30, 40, 50))




// 27. Create a function to count vowels.

// let str = "Stringo"

// function countVowels(str) {
//   let vowels = "aeiou"
//   let count = 0

//   for(let i = 0; i <str.length; i++){
//     if(vowels.includes(str[i])){
//     count++
//   }
//   }
//   return count
// }

// console.log(countVowels(str))




// 28. Create a function to check palindrome.

// let str = "mam"

// function checkPlaindrome(str) {
//   let reverse = ""
//   for(let i = 0; i <str.length; i++){
//     reverse =  str[i] + reverse
//   }
  
//   if(str === reverse){
//     console.log("Palindrome :", reverse)
//   } else {
//     console.log("Not a plaindrome :", reverse)
//   }
// }

// checkPlaindrome(str)




// 29. Create a callback function.

// function main(cb) {
//   console.log("main function")
//   cb()
// }

// function duplicate() {
//   console.log("duplicate function")
// }

// main(duplicate)




// 30. Create a higher-order function that executes another function twice.


//higher order func
// function cookFood(cb) {
//   console.log("food is cooking")
//   cb()  
//   cb()
// }


//callback function
// function notifyFood() {
//   console.log("your food is ready")
// }


// cookFood(notifyFood)







// -----------LEVEL 4 Started---- 



// 31. Write a function that returns another function.

// function anotherFunc() {
//   console.log("Func 1")
//   return function secondFunc() {
//     console.log("Func 2")
//   }
// }

// const result = anotherFunc()
// result()




// 32. Create a pure function for subtraction.

// function sunstract(a, b) {
//   return a - b
// }

// const result = sunstract(10, 5)
// console.log(result)




// 33. Create an impure function using a global variable.

// let result = 20

// function substract(n) {
//   result = result - n
//   return result
// }

// console.log(substract(5))





// 34. Write a function for factorial.

// function getFactorial(number) {
//   let factorial = 1
//   for(let i = 1; i <= number; i++){
//     factorial = factorial * i
//   }
//   return factorial
// }

// console.log(getFactorial(5))



// // 35. Write a recursive factorial function.
// later



// 36. Create an IIFE.

// (function runNow() {
//   console.log("Hello world")
// }())




// 37. Create a closure counter.

// function outerFunc() {
//   let count = 1
//   console.log(count)
//   return function inner() {
//     count++
//       console.log(count)
//   }
// }

// const result = outerFunc()
// result()
// result()
// result()



// 38. Create a function that executes only once.

// later



// 39. Create your own implementation of map.

// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// const result = numbers.map((number)=>{
//   return number * 2
// })

// console.log(result)




// 40. Return only active users from an array of users.

// const users = [
//   {
//     id: 1,
//     name: "Saood",
//     email: "saood@gmail.com",
//     isActive: true
//   },
//   {
//     id: 2,
//     name: "Rahul",
//     email: "rahul@gmail.com",
//     isActive: false
//   },
//   {
//     id: 3,
//     name: "Aman",
//     email: "aman@gmail.com",
//     isActive: true
//   },
//   {
//     id: 4,
//     name: "Karan",
//     email: "karan@gmail.com",
//     isActive: false
//   },
//   {
//     id: 5,
//     name: "Ali",
//     email: "ali@gmail.com",
//     isActive: true
//   }
// ]

// const activeUsers = users.filter((user)=>{
//   return user.isActive
// })

// console.log("Active users", activeUsers)





// 41. Calculate total revenue from an orders array.


// const orders = [
//   {
//     id: 101,
//     customer: "Saood",
//     product: "Laptop",
//     price: 55000,
//     quantity: 1,
//     status: "delivered"
//   },
//   {
//     id: 102,
//     customer: "Rahul",
//     product: "Mouse",
//     price: 800,
//     quantity: 2,
//     status: "delivered"
//   },
//   {
//     id: 103,
//     customer: "Aman",
//     product: "Keyboard",
//     price: 1500,
//     quantity: 1,
//     status: "pending"
//   },
//   {
//     id: 104,
//     customer: "Ali",
//     product: "Monitor",
//     price: 12000,
//     quantity: 2,
//     status: "delivered"
//   },
//   {
//     id: 105,
//     customer: "Karan",
//     product: "Headphones",
//     price: 2500,
//     quantity: 1,
//     status: "cancelled"
//   }
// ]

// let total = 0
// for(let order of orders){
//   if(order.status === "delivered"){

//     // total += order.quantity * order.price
//     total = total + (order.quantity * order.price)
//   }
// }

// console.log(total)



// Count Negative Numbers

// let arr = [1, 3, 5, 0, -4, -1, -7]
// let count = 0

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] < 0){
//     count++
//   }
// }

// console.log(count)



// Convert Names to Uppercase

// let names = ["khizra", "aayat", "fatima"]

// for(let name of names){
//   console.log(name.toUpperCase())
// }



// Find Users by City

// const users = [
//   {
//     id: 1,
//     name: "Saood",
//     age: 23,
//     city: "Rampur"
//   },
//   {
//     id: 2,
//     name: "Rahul",
//     age: 24,
//     city: "Delhi"
//   },
//   {
//     id: 3,
//     name: "Aman",
//     age: 22,
//     city: "Rampur"
//   },
//   {
//     id: 4,
//     name: "Khizra",
//     age: 21,
//     city: "Bareilly"
//   },
//   {
//     id: 5,
//     name: "Ali",
//     age: 25,
//     city: "Delhi"
//   },
//   {
//     id: 6,
//     name: "Fatima",
//     age: 22,
//     city: "Rampur"
//   }
// ]

// for(let user of users){
//   if(user.city == "Rampur"){
//     console.log("users from rampur :", user.name)
//   }
// }





// Calculate Order Total

// const orders = [
//   {
//     id: 101,
//     product: "Laptop",
//     price: 55000,
//     quantity: 1
//   },
//   {
//     id: 102,
//     product: "Mouse",
//     price: 800,
//     quantity: 2
//   },
//   {
//     id: 103,
//     product: "Keyboard",
//     price: 1500,
//     quantity: 1
//   },
//   {
//     id: 104,
//     product: "Monitor",
//     price: 12000,
//     quantity: 2
//   },
//   {
//     id: 105,
//     product: "Headphones",
//     price: 2500,
//     quantity: 1
//   }
// ]

// let total = 0
// for(let order of orders){
//   total = total + (order.quantity * order.price)
// }


//   console.log(total)





// Search Products

// const products = [
//   { id: 1, name: "iPhone 15", price: 65000, category: "Mobile" },
//   { id: 2, name: "Samsung S24", price: 72000, category: "Mobile" },
//   { id: 3, name: "MacBook Air", price: 95000, category: "Laptop" },
//   { id: 4, name: "Dell Inspiron", price: 58000, category: "Laptop" },
//   { id: 5, name: "iPad Air", price: 55000, category: "Tablet" },
//   { id: 6, name: "OnePlus 12", price: 60000, category: "Mobile" }
// ]


// const iphones = products.filter((product)=>{
//   return product.name.includes("iPhone") 
// })


// console.log(iphones)









// ===================================
// SHERYIANS JS PROBLEMS

// 1. Create two variables and swap their values.

// let a = 10
// let b = 20
// console.log(a, b)

// let temp = a
// a = b
// b = temp

// console.log(a, b)



//2. Can you swap two variables without using a third variable?

// let a = 10
// let  b= 20

// console.log(a, b)

// a = a + b
// b = a - b
// a = a - b

// console.log(a, b)




//3. Extract the word "World" from "Hello World".

// let str = "hello world"
// console.log(str.slice(0, 6))
// console.log(str.substring(0, 5))




//4. Replace "apple" with "mango" in a sentence.
// let str = "This is a apple"
// let result = str.replace("apple", "mango")
// console.log(result)




//5. Check whether a year is a leap year.

// function leapYear(year) {
//   if(year % 4== 0 && year % 100 != 0 || year % 400 == 0){
//     console.log("leap year", year)
//   } else {
//     console.log("Not a leap year", year)
//   }
// }


// leapYear(10)



//6. Check whether a number is divisible by both 3 and 5.


// function divisibleByBoth(num) {
//   if(num % 3 == 0 && num % 5 == 0){
//     console.log("Divisible by both", num)
//   } else if(num % 3 === 0 || num % 5 == 0){
//     console.log("Divisible by only one", num)
//   }else{
//     console.log("Not divivsible by num")
//   }
// }

// divisibleByBoth(15)

