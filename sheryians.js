// SHERYIANS JS PROBLEMS

// ==================================
// ##list 1 - JavaScript Beginner Practice Questions (Phase -1)
// ==================================





// 1 - Check if a string includes the word "JavaScript".

// let str = "This is a String"
// console.log(str.toLowerCase().includes("string"))





// 2 - Extract the word "World" from "Hello World".

// let str = "Hello world"
// console.log(str.slice(6, 11))






// 3 - Replace "apple" with "mango" in a sentence.

// let str = "this is a string"
// console.log(str.replace("string", "apple"))






// 4 - Split "HTML,CSS,JS" into an array.

// let str = "HTML, CSS, Javascript"
// console.log(str.split(' '))







// 5 -Remove extra spaces from a string.

// let string = "This is   a string"

// let newStr = ""
// for(str of string){
//   if(str !== " "){
//     newStr = newStr + str
//   }
// }

// console.log(newStr)








// 6 - Print the first character of a string.
// let str = "This is a string"
// console.log(str[0])







// 7 - Round 4.7 using Math.round().
// let num = 4.7
// console.log(Math.round(num))
// console.log(Math.floor(num))
// console.log(Math.ceil(num))







// 8 - Find the square root of 81.
// let num = 81
// console.log(Math.sqrt(num))






// 9 - Find the maximum number from 10, 20, 5, 99.
// let num1 = 10
// let num2 = 20
// let num3 = 40
// let num4 = 50
// console.log(Math.max(num1, num2, num3, num4))







// 10 - Generate a random number between 1 and 10.

// console.log(Math.floor(Math.random() * 10) + 1)







// 11 - Convert "99.99" into an integer.
// let num = "99.99"
// console.log(typeof num)
// console.log(num)
// console.log(".....")

// console.log(typeof Number(num))








//12- Use toFixed(2) on 3.141592.
// let num = 3.14000
// console.log(num.toFixed(2))








// 12 - Find the largest among two numbers.

// let num1 = 10
// let num2 = 25
// console.log(num1 > num2 ? "Num1 is grestest" : "Num 2 is grestest")








// 13 - Check whether a year is a leap year.

// function leapYear(year) {
//   if(year % 4 == 0 && year % 100 !== 0 || year % 400 == 0){
//     console.log("Leap year")
//   } else {
//     console.log("Not a leap year")
//   }
// }

// leapYear(2000)







// 14 - Check whether a number is divisible by both 3 and 5.

// function divisibleByBoth(a) {
//   if(a % 3 == 0 && a % 5 == 0){
//     console.log("Divisible by both")
//   } else if (a % 3 == 0 || a % 5 == 0){
//     console.log("Divisible by only one")
//   } else {
//     console.log("Not divisible by anyone")
//   }
// }

// divisibleByBoth(15)








// 15 - Create a simple grading system:

// function gradingSystem(marks) {
//   if(marks > 90){
//     console.log("Grade A")
//   } else if(marks > 75){
//     console.log("Grade B")
//   } else if (marks > 50){
//     console.log("Grade C")
//   } else {
//     console.log("Fail")
//   }
// }

// gradingSystem(97)








// 16 - Check whether a character is a vowel or consonant.
// function vowelConstraint(chr) {
//   if(chr === "a" ||
//     chr === "e" ||
//     chr === "i" ||
//     chr === "o" ||
//     chr === "u"
//   ) {
//     console.log("Vowel", chr)
//   } else {
//     console.log("Constraint", chr)
//   }
// }
// vowelConstraint("b")







// function checkVowel(chr) {
//   if("aeiou".includes(chr)){
//     console.log("vowel", chr)
//   }   else {
//     console.log("contstant", chr)
//   }
// }

// checkVowel("b")








// 17  - Check whether a username is "admin" and password is "1234".

// let username = "khizra"
// let password = "test123"


// if(username == "Youman" && password == "test123"){
//   console.log("Authorized")
// } else {
//   console.log("Not authorized")
// }









// 18 - Calculate the area of a rectangle.
// let area = 0

// function calculateArea(height, length) {
//   area = height * length
//   console.log(area)
// }

// calculateArea(10, 20)










// 19 - Convert kilometers into meters.

// function convertMeter(km) {
//   meter = km * 1000
//   console.log(meter)
// }

// convertMeter(5)









// 20 - Convert kilometers into meters.

// function convertKm(meter) {
//   return meter / 1000 
// }

// console.log(convertKm(5000))









// 20 - Convert feet into inches.

// function convertFeet(feet) {
//   return feet / 12
// }
// console.log("Feet :", convertFeet(24))









// 21 - Convert inches into feet.

// function convertInches(inch) {
//   return inch * 12
// }
// console.log("Inches :", convertInches(2))









// 22 - Calculate total marks and percentage of 5 subjects.

// let totalMarks = 0
// function getPercentage(hindi, english, maths) {
//   totalMarks = hindi + english + maths
//   console.log("Total marks: ", totalMarks)
//   console.log("Total percentage: ", (totalMarks / 300) * 100 )
// }

// getPercentage(78, 89 ,69)









// 23 - Calculate electricity bill based on units consumed.

// 0-100 = 5
// 101-200 = 7
// 201-300=10
// Above 300 = 12


// let units = 60

// function calculateBill(units) {
//   let bill = 0
//   if(units <= 100){
//     bill += (units * 5)
//   } else if(units <= 200){
//     bill += 100 * 5 + ((units - 100) * 7)
//   } else if (units <= 300){
//     bill += 100 * 5 + 100 * 7 + ((units - 200) * 10)
//   } 
//   console.log("Total bill : ", bill)  
// }

// calculateBill(units)








//24. Create a username generator using first name and birth year.


// function generateUsername(name, age) {
//   let username = name.slice(0, 4) + age
//   console.log("Username: ", username)
// }


// generateUsername("khizra", 27)






// 25. Check whether a string starts with a specific letter.

// function checkLetter(str) {
//   if(str.toLowerCase().startsWith("s")){
//     console.log("word starts with s")
//   } else {
//     console.log("word not started with s")
//   }  
// }

// checkLetter("string")









// 26. Count the total characters in a sentence excluding spaces.

// function countChr(str) {
//   let count = 0
//   for(s of str){
//     if(s !== " "){
//       count++
//     }
//   }
//   return count
// }

// console.log(countChr("This string"))








// Logical Thinking Questions

//27. Take two numbers and print which one is greater.

// function greatest(num1, num2) {
//   if(num1 > num2){
//     console.log("num1 is grestest", num1)
//   } else if(num2 > num1){
//     console.log("num2 is greatest", num2)
//   } else {
//     console.log("somwthing else happens")
//   }
// }

// greatest(10, 150)








//28. Check whether a number lies between 10 and 50.

// function numLiesBtn(num) {
//   if(num >= 10 && num <= 50){
//     console.log("Number lies between range", num)
//   } else {
//     console.log("Numbers not lies between range", num)
//   }
// }

// numLiesBtn(10)




// 29. Check whether a password length is greater than 8.

// function checkPasswordLength(password) {
//   if(password.length > 8 ){
//     console.log("Password greater then 8", password.length)
//   } else {
//     console.log("Password not greater then 8", password.length)
//   }
// }


// checkPasswordLength("test12345")







// // 30. Check if a person can drive:
// age > 18
// has licence = true

// function driveOrNot(age, licence) {
//   if(age > 18 && licence == true){
//     console.log("Person can Drive")
//   } else {
//     console.log("Person cannot Drive")
//   }
// }


// driveOrNot(19, false)








// 31. Check whether a number is divisible by 2, 3, or both.

// function checkNumDivisiblity(num) {
//   if(num % 2 == 0 && num % 3 == 0){
//     console.log("Number is divisible by both 2 and 3")
//   } else if(num % 2 == 0 || num % 3 == 0){
//     console.log("Number is divisible buy either 2 or 3")
//   } else {
//     console.log("Number not divisible by any")
//   }
// }


// checkNumDivisiblity(6)









// 32. Print "Good Morning", "Good Afternoon", or "Good Evening" based on time.



// function greating(name) {
//   let currentTime = new Date().getHours()

//   if(currentTime < 12){
//     console.log(`${name} Good Morning`)
//   } else if(currentTime < 16){
//     console.log(`${name} Good Afternon`)
//   } else if(currentTime < 24){
//     console.log(`${name} Good Night`)
//   } else {
//     console.log("Something went wrong")
//   }
// }

// greating("saood")






// 33.	Find whether a number is a multiple of 10.


// let num = 15

// function findMultiple(num) {
//   if(num % 10 == 0){
//     console.log(` ${num} Number is deveisble`)
//   } else {
//     console.log(` ${num} Number is not divisible by 10`)
//   }
// }

// findMultiple(num)








// 34.Create a simple discount calculator.

// let discount = 10
// let bill = 2000

// function calculateBill(discount, bill) {
//   let payableAmount = bill - ((bill / 100 ) * discount) 

//   console.log(payableAmount)
// }

// calculateBill(discount, bill)









// 35.	Check whether a product is in stock.



// 35. Check whether a product is in stock.

// let stock = 10

// function checkStock(stock) {
//   if (stock > 0) {
//     console.log("Product is in stock")
//   } else if (stock === 0) {
//     console.log("Product is out of stock")
//   } else {
//     console.log("Invalid stock quantity")
//   }
// }

// checkStock(stock)







// 36 .	Generate a random OTP of 4 digits.

// function generateOtp() {
//   let otp = Math.floor(Math.random() * 9999) + 1000

//   console.log(otp)
// }

// generateOtp()







// 37.	Find the last character of a string.

// let str = "This is a string"

// let last = str.slice(-1)
// console.log(last)






// 38.	Convert a full name into uppercase initials.

// let name = "rahul mamoon"

// function convertToUpper(name) {
//   let firstName = name.charAt(0).toUpperCase()
//   let lastName = name.charAt(6).toUpperCase()
  
//   let fullName = firstName + name.slice(1, 5) + " " + lastName + name.slice(7)
//   console.log(fullName)
// }

// convertToUpper(name)





// 39.	Check whether two strings are equal ignoring case sensitivity.


// function check(str, str2) {
//   if(str === str2){
//     console.log("Both are equal")
//   } else {
//     console.log("Both are not equal")
//   }
// }

// check("Hello")







// 40 .Create a simple login validation system.


// function loginSystem(email, password) {
//   if(email.toLowerCase() === "khizra@gmail.com" && password.toLowerCase()=== "test123"){
//     console.log("user is valid, login")
//   } else {
//     console.log("user is not valid")
//   }
// }


// loginSystem("khizra@gmail.com", "test123")




// 41 .Find whether a number is a 2-digit or 3-digit number.

// function checkNumber(num) {
//   if(num < 100){
//     console.log("Number is 2 digit")
//   } else if(num < 1000){
//     console.log("Number is 3 digit")
//   } else {
//     console.log("Not valid number")
//   }
// }

// checkNumber(100)






// 98.	Create a mini ATM balance checker.


// function atmBalance(password) {
//   let bal = 50000
//   if(password.toLowerCase() === "test123"){
//     console.log(`Your balance is ${bal}`)
//   } else {
//     console.log("Not a valid user")
//   }
// }

// atmBalance("test123")








// 99.	Simulate a traffic light system using switch.

// let light = "green"

// function trafficLight(light) {
//   switch (light) {
//     case "red":
//       console.log("stop")
//       break;

//     case "yellow":
//       console.log("wait")
//       break;
    
//     case "green":
//       console.log("go")
//       break;
  
//     default:
//       break;
//   }
// }

// trafficLight(light)

























// ==================================
//#list 2: JavaScript Beginner Practice Questions (Phase -2) Sheet: 1
// ==================================


// Intermediate Level

// 3. Create a function that accepts unlimited numbers and returns their sum using rest operator.



// function sumOfElements(...num) {
//   let sum = 0

//   for(let i = 0; i < num.length; i++){
//     sum += num[i]
//   }
//   console.log(sum)
//   }

// sumOfElements(10, 20, 10)





// Write a function that counts vowels in a string.


// function countVowels(str) {
//   let count = 0
//   let vowels = "aeiou"

//  for(let i = 0; i < str.length; i++){
//   if(vowels.includes(str[i])){
//     count++
//   }
//  }

//   console.log(count)
// }

// countVowels("abce")





// Create a function that checks if a string is palindrome.

// function checkPalindrom(str) {
//   let reverse = str.split('').reverse().join('')
//   console.log(reverse)

//   if(str === reverse){
//     console.log("Palindrome")
//   } else {
//     console.log("Not a plaindome")
//   }
// }

// checkPalindrom("mam")






// 6. Write a callback function example using setTimeout.


// function greet() {
//   console.log("Hello")
// }

// setTimeout(()=>{
//   greet()
// }, 100)






// 7. Create a higher-order function that executes another function twice.

// function cookFood(cb) {
//   console.log("Food is cooking")
//   cb()
//   cb()
// }

// function notifyCustomer() {
//   console.log("Your food is ready")
// }

// cookFood(notifyCustomer)






// 8. Write a function that returns another function.


// function outer() {
//   console.log("Outer function")

//   return function innner(){
//     console.log("Inner function")
//   }

// }

// outer()()








// 9. Create a pure function for subtraction.


// function substract(num) {
//   let subs = num - 5
//   return subs
// }

// console.log(substract(10))







// 10 . Create an impure function using global variable modification.

// let val = 10

// function addition(num){
//   let sum = val + val
//   return sum
// }

// console.log(addition(10))










// Part 2 — Advanced Functions (21–35)

// need to do later



// write a recrcise function

// function hello() {
//   console.log("Hello")
  
//   hello()
// }

// hello()







// Create an IIFE that prints "Executed".

// (
// function () {
//   console.log("Executed")
// }())








// Part 3 — Arrays Basics (36–55)





// Create an array of 5 fruits.

// let arr = ["banana","apple", "orange"]
// console.log(arr[0])
// console.log(arr[arr.length-1])
// console.log(arr.length)

// arr.push("Mango")
// arr.pop()
// console.log(arr)
// arr.unshift("Mango")
// arr.shift()
// console.log(arr)




// Reverse an array.

// let arr = [1, 2, 3, 4, 6, 7, 8, 9]

// for(let i = arr.length-1; i >= 0; i--){
//   console.log(arr[i])
// }





// Sort numbers ascending.

// let arr = [50, 80, 10, 90, 5, 0]

// arr.sort((a, b)=>{
//   return a - b
// })

// console.log(arr)






// Sort numbers desccending.

// let arr = [50, 80, 10, 90, 5, 0]

// arr.sort((a, b)=>{
//   return b - a
// })

// console.log(arr)






// Intermediate

// Use splice to remove elements.


// let arr = [50, 80, 10, 90, 5, 0]
// arr.splice(0, 3)
// console.log(arr)






// Use splice to insert elements.

// let arr = [50, 80, 10, 90, 5, 0]

// arr.splice(0, 0, 300)
// console.log(arr)







// Use slice to copy array.

// let arr = [50, 80, 10, 90, 5, 0]

// let newArr = arr.slice(0, )

// console.log(newArr)







// Find index of an element.

// let arr = [50, 80, 10, 90, 5, 0]

// console.log(arr.indexOf(80))
// console.log(arr.indexOf(0))





// Check if array contains a value.

// let arr = [50, 80, 10, 90, 5, 0]

// console.log(arr.includes(10))





// Merge two arrays using spread operator.

// let arr1 = [10, 20, 30]
// let arr2 = [40, 50, 60]

// console.log(...arr1, ...arr2)





// Copy array using spread operator.

// let arr1 = [10, 20, 30]
// let arr2 = [...arr1]

// console.log(arr2)






// Find maximum value using Math.max.

// let arr1 = [10, 20, 30]

// let largest = Math.max(...arr1)
// console.log(largest)









// Swap two variables using destructuring.

// let a = 10
// let b = 20

// [a, b] = [b, a]

// console.log(a, b)








// Part 4 — Array Iteration Methods (56–75)


// Use forEach to print all numbers doubled.

// let arr = [1, 2, 3, 4, 5]

// arr.forEach((num)=>{
//   console.log(num * 2)
// })





// Use map to square all numbers.

// let arr = [1, 2, 3, 4, 5]

// let double = arr.map((item)=>{
//   return item * item
// })

// console.log(double)






// Use filter to get even numbers.

// let arr = [1, 2, 3, 4, 5]

// let even = arr.filter((num)=>{
//   return num % 2 == 0
// })

// console.log(even)






// Use reduce to calculate sum.

// let arr = [1, 2, 3, 4, 5]

// let sum = arr.reduce((acc, curr)=>{
//   return acc + curr
// })

// console.log(sum)





// Use reduce to find maximum number.

// let arr = [1, 2, 3, 4, 5]

// let max = arr.reduce((acc, curr)=>{
//   if(curr > acc){
//     acc = curr
//   }
//   return acc
// })

// console.log(max)





// Use find to get first even number.

// let arr = [1, 2, 3, 4, 5]

// let even = arr.find((num)=>{
//   return num % 2 == 0
// })

// console.log(even)





// get even sum using reduce and filter

// let arr = [1, 2, 3, 4, 5]

// let even = arr.filter((num)=>{
//   return num % 2 == 0
// }).reduce((acc, curr)=>{
//   return acc + curr
// })

// console.log(even)






// Use findIndex to locate number > 50.

// let arr = [10, 20, 45, 60, 80, 100]

// let greater = arr.findIndex((num)=>{
//   return num > 50
// })

// console.log(greater)








// Use some to check if any number is negative.

// let arr = [10, 20, 45, 60, 80, 100]

// let result = arr.some((num)=>{
//   return num < 0
// })

// console.log(result)








// Use every to check if all numbers are positive.

// let arr = [10, 20, 45, 60, 80, 100]

// let result = arr.every((num)=>{
//   return num > 0
// })

// console.log(result)






// Create array of names and convert all to uppercase.

// let arr = ["rohan", "khizra", "aman", "piyush"]

// for(let i = 0; i < arr.length; i++){
//   console.log(arr[i].toUpperCase())
// }






// Filter all students with marks > 80.

// let students = [
//   { name: "Saood", marks: 85 },
//   { name: "Ali", marks: 72 },
//   { name: "Ahmed", marks: 90 },
//   { name: "Usman", marks: 65 },
//   { name: "Hamza", marks: 95 },
//   { name: "Zaid", marks: 80 }
// ]

// let slected = students.filter((student)=>{
//   return student.marks > 80
// })

// console.log(slected)








// Calculate average using reduce.

// let arr = [1, 2, 3, 4, 5]

// let sum = arr.reduce((acc, curr)=>{
//   return (acc + curr)
// }, 0)

// console.log(sum / arr.length)








// Count occurrences of numbers in array.

// let arr = [1, 2, 3, 4, 5, 5]

// let obj = {}


// for(let i = 0; i < arr.length; i++){
//   if(obj[arr[i]]){
//     obj[arr[i]]++
//   } else {
//     obj[arr[i]] = 1
//   }
// }

// console.log(obj)











// Flatten nested arrays using flat.

// let arr = [1, 2, [3, 4], 5, [6, 7]]

// let result = arr.flat()
// console.log(result)










// Remove duplicates using Set.

// let arr = [1, 2, 3, 4, 5, 5, 4]
// let unique = new Set(arr)

// console.log(unique)









// Sort array of objects by age.
// let users = [
//   { name: "Saood", age: 23 },
//   { name: "Ali", age: 19 },
//   { name: "Ahmed", age: 25 },
//   { name: "Usman", age: 21 }
// ]


// users.sort((a, b)=>{
//   return a.age - b.age
// })

// console.log(users)









// Find total price of shopping cart.

// let cart = [
//   { name: "Laptop", price: 50000, quantity: 1 },
//   { name: "Mouse", price: 500, quantity: 2 },
//   { name: "Keyboard", price: 1500, quantity: 1 }
// ]

// let total = 0
// let payableAmt = cart.forEach((product)=>{
//   let price = product.price
//   let quantity = product.quantity
//   total += (price * quantity)
// })

// console.log(total)





// let total = cart.reduce((acc, curr)=>{
//   return acc + (curr.price * curr.quantity)
// }, 0)

// console.log(total)







// Chain filter and map.

// let products = [
//   { name: "Laptop", price: 50000, category: "Electronics" },
//   { name: "Mouse", price: 500, category: "Electronics" },
//   { name: "Shirt", price: 1200, category: "Clothing" },
//   { name: "Keyboard", price: 1500, category: "Electronics" },
//   { name: "Shoes", price: 2000, category: "Clothing" }
// ]



// let selected = products.filter((item)=>{
//   return item.category === "Electronics"
// }).map((name)=>{
//   return name.name
// })

// console.log(selected)









// Part 5 — Objects Basics (76–90)


// let student = {
//   name: "khiza", 
//   email : "khizra@gmail.com"
// }


// using dot notation
// console.log(student.name) 


// using brackets
// console.log(student["name"])


// using objects

// console.log(Object.keys(student))  //key
// console.log(Object.values(student)) //values




// adding new property
// student.age = 23
// console.log(student)



// Update existing property.
// student.name = "youman"
// console.log(student)



// Delete a property.

// delete student.age
// console.log(student)






// Create object method.

// let student = {
//   name: "khizra", 
//   age: 23,

//   greet: function(){
//     console.log(this.name)
//   }


// }

// student.greet()








// Create nested object.

// let family = {
//     name: "visal", 
//     age: 65, 
//     child: {
//       name: "khizra", 
//       age2:  23
//     }
// }

// console.log(family.child)





// Access deeply nested property.

// console.log(family.child.name)



// Destructure object properties.

// let {name, age, email} = family
// console.log(name, age)





// Rename variables while destructuring.

// let {name: naam, email , age} = family
// console.log(naam)






// Copy object using spread operator.

// let obj2 = {...family}

// console.log(obj2)





// Merge two objects.
// let obj1 = {
//   name: "Khizra",
//   age: 23
// };

// let obj2 = {
//   city: "Bareilly",
//   role: "Developer"
// };

// let result = { ...obj1, ...obj2 };

// console.log(result);













// Part 6 — Objects Basics (90-)


// Use Object.keys() on object.
// Use Object.values().
// Use Object.entries().
// let student = {
//   name: "khizra",
//   age: 23
// }

// console.log(Object.keys(student))
// console.log(Object.values(student))
// console.log(Object.entries(student))








// Loop through object using for...in.

// let student = {
//   name: "khizra",
//   age: 23
// }

// for(let prop in student){
//   console.log(prop)
// }








// Freeze an object and test modification.

// let student = {
//   name: "Khizra",
//   age: 23
// };

// Object.freeze(student)

// student.name = "youman"
// console.log(student)






// Seal an object and test modification.

// let student = {
//   name: "Khizra",
//   age: 23
// };

// Object.seal(student)

// student.name = "youman"
// console.log(student)

// delete student.name //cannot work





// Create array of objects for users.

// let users = [
//   {name: "khiarz", age: 23}, 
//   {name: "fatima", age: 18}, 
//   {name: "aadnan", age: 26}, 
// ]






// Find user with highest age.

// let users = [
//   {name: "khiarz", age: 23}, 
//   {name: "fatima", age: 18}, 
//   {name: "aadnan", age: 26}, 
// ]


// let highest = users.reduce((acc, curr)=>{
//   return acc.age > acc.age ? acc : curr
// })
// console.log(highest)







// Build a mini TODO app using arrays + objects.








// Bonus Hard Questions

// const arr = [1,2,3];
// arr[10] = 5;
// console.log(arr.length);


// console.log(typeof []);


// console.log([1,2] + [3,4]);



// function x(a,b){
//   return a+b;
// }
// console.log(x(2));






// Ultra Advanced Practice

// left, Later have to do














// Scenario-Based Questions


// You have an array of users. Return only active users.


// const users = [
//   { id: 1, name: "Saood", active: true },
//   { id: 2, name: "Ali", active: false },
//   { id: 3, name: "Ahmed", active: true },
//   { id: 4, name: "Usman", active: false }
// ];


// const active = users.filter((user)=>{
//   return user.active == true
// })

// console.log(active)




// Calculate total revenue from orders array.

// const orders = [
//   { id: 1, amount: 500 },
//   { id: 2, amount: 1200 },
//   { id: 3, amount: 800 },
//   { id: 4, amount: 1500 }
// ];


// const total = orders.reduce((acc, curr)=>{
//   return acc + curr.amount
// }, 0)

// console.log(total)





// Find second largest number in array.

// let arr= [1, 2, 3, 4, 5, 6, 7]

// let max = Math.max(1, 2)
// let secondMax = Math.min(1, 2)

// for(let i = 0; i < arr.length; i++){
//   if(arr[i] > max){
//     secondMax = max
//     max = arr[i]
//   } else if(arr[i] > secondMax && arr[i] < max){
//     secondMax = arr[i]
//   }
// }

// console.log(secondMax)
// console.log(max)






//## Logic Building Questions


// Rotate array by k positions.

// let arr = [1,2, 3, 4, 5, 6, 7]
// let k = 1

// for(let j = 0; j < k; j++){
//   let first = arr[0]
// for(let i = 0; i < arr.length -1; i++){
//   arr[i] = arr[i + 1]
// }
// arr[arr.length-1] = first
// }

// console.log(arr)







// Find duplicate elements.

// let arr = [1, 2, 3, 4, 5, 2, 4]
// let newArr = []


// for(let i = 0; i < arr.length; i++){
//   if(!newArr.includes(arr[i])){
//     newArr.push(arr[i])
//   }
// }
// console.log(newArr)









// Merge two sorted arrays.

// let arr = [1, 2, 3]
// let arr2 = [4, 5, 6]

// console.log(...arr, ...arr2)






// Convert array into object.

// let arr = [1, 2, 3]

// let obj = Object.assign({}, arr)
// console.log(obj)









// Convert object into array.

// let obj = {
//   1 : 1, 
//   2 : 2
// }

// let arr =  Object.keys(obj)
// console.log(arr)







// Capitalize first letter of every word.

// let str = "This is a string"
// let words = str.split(" ")
// let result = ""

// for(let i = 0; i < words.length; i++){
//   let first = words[i].slice(0, 1).toUpperCase()
//   let rest = first + words[i].slice(1, ).toLowerCase()
//   result += rest + " "
// }

// console.log(result)






// Remove falsy values from array.

// let arr = [1, 0, "hello", false, "", 2, null, undefined, NaN, 5];
// let newArr = []


// for(let i = 0; i < arr.length; i++){
//   if(arr[i]){
//     newArr.push(arr[i])
//   }
// }
// console.log(newArr)






// Find longest word in sentence.

// let str = "this is a string of javascript"
// let words = str.split(" ")
// let longestWord = words[0]

// for(let i = 0; i < words.length; i++){
//   if(longestWord.length < words[i].length){
//     longestWord = words[i]
//   }
// }

// console.log(longestWord)










// ==================================
// JavaScript Beginner Practice Questions (Phase -2 ) Sheet - 2
// ==================================


// let arr = [1, 4, 8, "hello", "battle", true, false, [5, "nested"]]

// console.log(arr)
// console.log(arr[arr.length-1])






// 2. Indexing in Array

// ### Hard

// Swap the second and second-last element using indexing.

// let arr = [1, 4, 7, 0, 8, 4, 2, 7]

// let temp = arr[1]
// arr[1] = arr[arr.length-2]
// arr[arr.length-2] = temp

// console.log(arr)







// 3. Multi-Dimensional Arrays

// ### Intermediate

// Create a 2D array and print all first elements of inner arrays.

// **Hint:** Double indexing


// let arr = [
//   [10, 20],
//   [5, 80],
//   [40, 100],
// ]

// console.log(arr[0][0])
// console.log(arr[1][0])
// console.log(arr[2][0])


// for(let i = 0; i < arr.length; i++){
//   console.log(arr[i][0])
// }





// Hard

// Find the sum of all diagonal elements in a 3x3 matrix.

// let arr = [
//   [10, 20, 30],
//   [40, 50, 60],
//   [70, 80, 90]
// ];

// let sum = 0
// for(let i = 0; i < arr.length; i++){
//   sum = sum + arr[i][i]
// }
// console.log(sum)






// 4. length

// Create a function that checks whether array length is even or odd.

// let arr = [1, 5, 8, 0, 5, 3, 7, 8]
// function checkLength(arr) {
//   for(let i = 0; i < arr.length; i++){
//     if(arr.length % 2 == 0){
//       console.log("Even length", arr.length)
//     } else {
//       console.log("Odd length", arr.length)
//     }
//   }
// }

// checkLength(arr)









// 5. push()

// Add 3 new elements at the end of array.

// let arr = [1, 2, 3, 4, 5]
// console.log(arr)

// arr.push(6, 7, 8)

// console.log(arr)






// Add elements dynamically inside loop from another array.

// let arr = [1, 2, 3, 4, 5]
// let arr2 = [6, 7, 8, 9]

// for(let i = 0; i < arr2.length; i++){
//   arr.push(arr2[i])
// }

// console.log(arr)




// 6. pop()


// let arr = [1, 2, 3, 4, 5]
// let remove = arr.pop()
// console.log(remove)




// Keep removing elements until array becomes empty.

// let arr = [1, 2, 3, 4, 5]

// while(arr.length > 0){
//   arr.pop()
//   console.log(arr)
// }

// console.log("Final array", arr)






// 7. unshift()

// Add one username at beginning of array.


// let arr = [1, 2, 3,4, 5]
// arr.unshift("khizra")

// console.log(arr)




// Insert multiple elements at beginning without replacing existing ones.


// let arr = [1, 2, 3, 4, 5, 8, 9, 0]

// arr.unshift("khizra", "youman")
// console.log(arr)



// --------------------------------


// Q1. Create a function that returns the sum of two numbers.


function makeSum(a, b) {
  let sum = a + b
}

console.log(makeSum)