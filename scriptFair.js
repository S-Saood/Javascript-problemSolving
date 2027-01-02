//#------SHERYIANS JS PROBLEMS---------
//==================================
// ##list 1 - JavaScript Beginner Practice Questions (Phase -1)
// ==================================


// 1. @Strings--------------------




// 36.	Convert a string into lowercase.

// let str = "stRinG"
// console.log(str.toLowerCase())





// 37.	Check if a string includes the word "JavaScript".

// let str = "this is a javascript"
// console.log(str.includes("javascript"))








// 38.	Extract the word "World" from "Hello World".

// let str = "Hello world"
// console.log(str.split(' ')[1])





// 39.	Replace "apple" with "mango" in a sentence.

// let str = "Apple"
// str = "mango"
// console.log(str)






// 40.	Split "HTML,CSS,JS" into an array.

// let str = "HTML, CSS, JS"
// console.log(str.split(' '))






// 41.	Remove extra spaces from a string.

// let str = "this is a string"
// console.log(str.trim())







// 42.	Repeat the word "Hi" 5 times.

// let str = "hi"
// for(let i = 0; i < 5; i++){
//   console.log(str)
// }







// 43.	Print the first character of a string.

// let str = "string"
// console.log(str[0])








// 44.	Use template literals to print: "My name is Aman and I am 20 years old"


// let name = "Aman"
// let age = 20

// console.log(`My name is ${name} and i am ${age} years old`)






// 2. @Numbers & Math---------------


// 45.	Round 4.7 using Math.round().

// let num = 4.7
// console.log(Math.round(num))




// 46.	Find the square root of 81.

// let num = 81
// console.log(num * num)






// 47.	Find the maximum number from 10, 20, 5, 99.

// let arr = [10, 20, 5, 99]
// let max = Math.max(...arr)
// console.log(max)









// 48.	Generate a random number between 1 and 10.

// console.log(Math.floor(Math.random()*10))









// 49.	Convert "99.99" into an integer.

// let num = 99.99
// console.log(Math.floor(num))

// console.log(Math.ceil(num))




// 50.	Check whether 25 is an integer or not.


// let num = "25"

// console.log(Number.isInteger(num) ? "integer" : "Not an integer")










// 51.	Use toFixed(2) on 3.141592.

// let num = 3.1448789

// console.log(num.toFixed(2))









// 3. @Conditionals---------------

// 52.	Check whether a number is positive or negative.


// let num = -10
// console.log(num > 0 ? "Positive" : "Negative")






// 53.	Check whether a number is even or odd.

// let num = 10

// console.log(num % 2 == 0 ? "Even" : "Odd")








// 54.	Check whether a person is eligible to vote.

// let age = 18

// console.log(age >= 18 ? "Eligible" : "Not eligible")









// 55.	Find the largest among two numbers.

// let num = [10, 20]

// console.log(Math.max(...num))








// 56.	Find the largest among three numbers.

// let num = [10, 20, 30, 40]

// console.log(Math.max(...num))









// 57.	Check whether a year is a leap year.


// let year = 2020
// if(year % 4 == 0 && year % 100 !== 0 || year % 400 === 0){
//   console.log("Leap year", year)
// } else {
//   console.log("Not a leap year", year)
// }











// 58.	Check whether a number is divisible by both 3 and 5.

// let num = 15

// if(num % 3 == 0 && num % 5 === 0){
//   console.log("Divisible by both", num)
// } else {
//   console.log("Not divisible by both")
// }








// 60.	Check whether a character is a vowel or consonant.

// let chr = "e"

// let vowels = "aeiou"

// if(vowels.includes(chr)){
//   console.log("Vowels", chr)
// } else {
//   console.log("Not a vowel", chr)
// }








// 63.	Check whether a username is "admin" and password is "1234".


// let admin = "youman" 
// let password = "test123"


// if(admin === "youman" && password == "test123"){
//   console.log("Authorized")
// } else {
//   console.log("Not authorized")
// }





// 4. @Mixed Practice Questions---




// 71.	Create a mini biodata program 

// function biodata(name, age, education) {
//   console.log(`My name is ${name}, my age is ${age} and my education is ${education}`)
// }

// biodata("khizra", 20, "graducation")




// 72.	Calculate the area of a rectangle.

// let length = 10
// let breadth = 40

// console.log(length * breadth)








// 73.	Calculate the simple interest.

// let principle = 10000
// let rate = 5
// let time = 2


// console.log((principle * rate * time) / 100)








// 75.	Convert kilometers into meters.

// let km = 10
// console.log("Meter :", km * 1000)


// let m = 1000
// console.log("Km :", m / 1000)










// 76.	Calculate total marks and percentage of 5 subjects.

// let maths = 90
// let english = 70
// let hindi = 85
// let urdu = 75
// let science = 79

// let totalMarks = maths + english + hindi + urdu + science

// console.log("Percentage: ", Math.floor((totalMarks * 100) / 500) )










// 78.	Create a username generator using first name and birth year.

// let name = "khizra"
// let age = 21

// console.log(name + age)








// 79.	Check whether a string starts with a specific letter.

// let str = "string"

// console.log(str.startsWith("s"))








// 80.	Count the total characters in a sentence excluding spaces.

// let str = "This is a    string"

// let count = 0
// for(let i = 0; i < str.length; i++){
//   if(str[i] !== " "){
//     count++
//   }
// }
// console.log(count)









// @5. Logical Thinking Questions----






// 81.	Take two numbers and print which one is greater.

// console.log(Math.max(10, 20))







// 82.	Check whether a number lies between 10 and 50.

// let num = 8

// console.log(num > 10 && num < 50 ? "Lies" : "not lies")








// 83.	Check whether a password length is greater than 8.

// let password = "test1234"
// console.log(password.length >= 8  ? "Valid" : "Not valid")







// 84.	Check if a person can drive:
// •	age > 18
// •	has license = true

// let age = 18
// let license = true

// console.log(age >= 18 && license == true ? "Can drive" : "Cannot drive")











// 87.	Find whether a number is a multiple of 10.

// let num = 40

// console.log(num % 10 === 0)









// 89.	Check whether a product is in stock.


// let obj = [
//   { name: "p1", stock: 4 },
//   { name: "p2", stock: 4 },
//   { name: "p3", stock: 4 }
// ];


// console.log(obj[2].stock > 0 ? "Stock he" : "Nhi he")









// 90.	Calculate final bill after GST.

// let amount = 1000
// let gst = 18
// let payableAmount = amount - (amount * gst) / 100

// console.log(payableAmount)



// @6.Challenge Questions for Beginners



// 91.	Generate a random OTP of 4 digits.


// console.log(Math.floor(1000 + Math.random() * 9999))




// 92.	Reverse a 3-letter string manually.


// let str = "This is a string"

// let reverse = str.split(' ').reverse().join(' ')
// console.log(reverse)



/*        SHEET = 1 completed
===================================*/


// @SHEET - 2

// 📑JavaScript Beginner Practice Questions (Phase -2 ) Sheet  - 1



// Write a function to calculate the square of a number.

// function square(num) {
//   console.log(num * num)
// }

// square(5)





// Create a function that checks whether a number is even or odd.

// function evenOdd(num) {
//   console.log(num % 2 == 0)
// }

// evenOdd(10)





// Write a function that returns the greater of two numbers.


// function greater(num1, num2) {
//   console.log(Math.max(num1, num2))
// }

// greater(10, 15)





// Create a function to calculate area of rectangle.

// function areaRectangle(length, bredth) {
//   console.log(length * bredth)
// }

// areaRectangle(10, 15)




// Write a function that returns "Adult" if age ≥ 18 else "Minor".

// function checkIt(age) {
//   if(age > 18){
//     return "Adult"
//   } else {
//     return "Minor"
//   }
// }

// console.log(checkIt(19))





// Create a function to reverse a string.

// function reversString(str) {
//   let reverse = str.split("").reverse().join('')
//   console.log(reverse)
// }

// reversString("string")



// @Intermediate Level--------------

// Write a function expression for multiplication.

// const mul = function (a, b){
//   console.log(a * b)
// }

// mul(10, 2)




// Create a function that accepts unlimited numbers and returns their sum using rest operator.

// function multiply(...a) {
//   let sum = a.reduce((acc, curr)=> acc + curr)
//   return sum
// }

// console.log(multiply(10, 30))




// Write a function that counts vowels in a string.

// let vowels = "aeiou"

// function countVowels(str) {
//   let count = 0
//   for(let chr of str){
//     if(vowels.includes(chr)){
//     count++
//   }
//   }
//     console.log(count)
// }

// countVowels("javascript")











// Create a function that checks if a string is palindrome.

// let str = "mam"

// function checkPlaindrome(str) {
//   let reverse = str.split("").reverse().join('')
//   if(str === reverse){
//     console.log("Plandomome :", str)
//   } else {
//     console.log("Not a plindrome :", str)
//   }
// }

// checkPlaindrome(str)






// Write a callback function example using setTimeout.

// function run() {
//   console.log("Running function 1")
// }

// setTimeout(()=>{
//   run()
// }, 1000)


// setTimeout(run, 1000)







// Create a higher-order function that executes another function twice.

// function greet() {
//   console.log("Good morning")
// }


// function executesTwice(callback) {
//   callback()
//   callback()
// }

// executesTwice(greet)







// Write a function that returns another function.

// function greet() {
//   return function inside() {
//     console.log("From inside")
//   }
// }

// const rest = greet()
// rest()





// Part 2 — Advanced Functions (21–35)

// Create an IIFE that prints "Executed".

// (function () {
//   console.log("Executes")
// }())



// @Arrays basis---------------

// Print first and last element of array.
// let arr = ["apple", "mango", "banana", "peech"]

// console.log(arr[0])
// console.log(arr[arr.length-1])
// console.log(arr.length)
// arr.reverse()
// console.log(arr)



// Sort numbers ascending.
// let arr = [4, 6, 8, 9, 3,1 , 7]

// let asc = arr.sort((a, b)=>{
//   return a - b
// })
// console.log(asc)

// let dsc = arr.sort((a, b)=>{
//   return b - a
// })
// console.log(dsc)






// @Intermediate

// let arr = [1, 2, 3, 6, 8, 9]

// arr.splice(0, 2)
// console.log(arr)
// arr.splice(0, 0, 1, 2, 3)
// console.log(arr)


// console.log(arr.indexOf(6))




// Merge two arrays using spread operator.
// let arr = [1, 2, 3]
// let arr2 = [5, 4, 6]

// console.log(arr, ...arr2)




// Find maximum value using Math.max.

// let arr = [1, 2, 3, 4, 5]
// let max = Math.max(...arr)
// console.log(max)






// Swap two variables using destructuring.

// let a = 10;
// let b = 20;

// [a, b] = [b, a];

// console.log(a); // 20
// console.log(b); // 10






// Part 4 — Array Iteration Methods (56–75)


// Use forEach to print all numbers doubled.
// let arr = [1, 2, 3, 4, 5]
// arr.forEach((ele)=>{
//   console.log(ele * 2)
// })





// Use map to square all numbers.
// let arr = [1, 2, 3, 4, 5]

// let square = arr.map((a)=>{
//   return a * a
// })
// console.log(square)





// Use filter to get even numbers.
// let arr = [1, 2, 3, 4, 5, 6]
// let even = arr.filter((a)=>{
//   return a % 2 == 0
// })
// console.log(even)



// Use reduce to calculate sum.
// let arr = [1, 2, 3, 4,5]
// let sum = arr.reduce((acc, curr)=>{
//   return acc + curr
// })
// console.log(sum)






// Use reduce to find maximum number.
// let arr = [1, 2, 3, 4, 5]
// let max = arr.reduce((acc, curr)=>{
//   if(acc < curr){
//     acc = curr
//   }
//   return acc
// })
// console.log(max)






// Use find to get first even number.
// let arr = [1, 2, 3, 4, 5, 6]
// let even = arr.find((a)=>{
//   return a % 2 == 0
// })

// console.log(even)







// Use findIndex to locate number > 50.
// let arr = [10, 25, 40, 60, 75, 90];

// let findI = arr.findIndex((a)=>{
//   return a > 50
// })

// console.log(findI)







// Use some to check if any number is negative.

// let arr = [10, 25, 40, 60, -75, 90];

// let negative = arr.some((a)=>{
//   return a < 0
// })
// console.log(negative)




// Use every to check if all numbers are positive.
// let arr = [10, 25, 40, 60, -75, 90];

// let positive = arr.every((a)=>{
//   return a > 0
// })
// console.log(positive)





// Create array of names and convert all to uppercase.
// let arr = ["Apple", "Mango", "Peech"]

// let upper = arr.map((ele)=>{
//   return ele.toUpperCase()
// })

// console.log(upper)





// Filter all students with marks > 80.
// let students = [
//   { name: "Saood", marks: 85 },
//   { name: "Ali", marks: 65 },
//   { name: "Ahmed", marks: 92 },
//   { name: "Hamza", marks: 75 },
//   { name: "Omar", marks: 88 }
// ];

// let select = students.filter((student)=>{
//   return student.marks > 80
// })
// console.log(select)







// Calculate average using reduce.
// let arr = [1, 2, 3, 4, 5]
// let sum = arr.reduce((acc, curr)=>{
//   return acc + curr
// }, 0)
// console.log(sum  / arr.length)





// Remove duplicates using Set.
// let arr = [1, 2, 3, 4, 2, 3,4 , 2, 3]

// let unique = new Set(arr)
// console.log(unique)







// Sort array of objects by age.

// let users = [
//   { name: "Saood", age: 24 },
//   { name: "Ali", age: 19 },
//   { name: "Ahmed", age: 28 },
//   { name: "Omar", age: 21 }
// ];

// let sort = users.sort((a, b)=>{
//   return a.age - b.age
// })
// console.log(sort)





// Find total price of shopping cart.

// let cart = [
//   { name: "Laptop", price: 50000, quantity: 1 },
//   { name: "Mouse", price: 500, quantity: 2 },
//   { name: "Keyboard", price: 1500, quantity: 1 },
//   { name: "Headphones", price: 2000, quantity: 2 }
// ];

// let total = cart.map((item)=>{
//   return item.price * item.quantity
// })

// console.log(total)










// Chain filter and map.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let select = arr.filter((a)=>{
//   return a > 5
// }).map((ele)=>{
//   return ele * 2
// })
// console.log(select)




// Count occurrences of numbers in array.
// let arr = [1, 2, 3, 4, 5, 6, 2, 5, 2]

// let frequency = {}

// arr.forEach((num)=>{
//   if(frequency[num]){
//     frequency[num]++
//   } else {
//     frequency[num] = 1
//   }
// })
// console.log(frequency)




// --------------------------------

// Part 5 — Objects Basics (76–90)

// Create object for a student.

// let student = {
//   name: "khizra", 
//   age: 21, 
//   add : "lal masjid"
// }

// console.log(student.age)
// console.log(student["name"])
// student.status = "Single" //add new property
// console.log(student.status)

// student.age = 22 //update property
// console.log(student.age)

// delete student.age  //delete property
// console.log(student)




// Merge two objects.

// let student = {
//   name: "khizra", 
//   age: 21, 
//   add : "lal masjid"
// }

// let student2 = {
//   name: "youman", 
//   age: 25, 
//   add : "lal masjid"
// }

// let merge = {
//   ...student, 
//   ...student2
// }
// console.log(merge) 






// Part 6 — Advanced Objects + Real Logic (91–100)

// Use Object.keys() on object.

// let student = {
//   name: "khizra", 
//   age: 21, 
//   add : "lal masjid"
// }

// console.log(Object.keys(student))
// console.log(Object.values(student))
// console.log(Object.entries(student))




// Loop through object using for...in.

// let student = {
//   name: "khizra", 
//   age: 21, 
//   add : "lal masjid"
// }

// for(let prop in student){
//   console.log(prop)
// }





// Freeze an object and test modification.

// let student = {
//   name: "khizra", 
//   age: 21, 
//   add : "lal masjid"
// }

// Object.freeze(student)

// console.log(student)
// student.age = 28
// console.log(student)







// Seal an object and test modification.

// let student = {
//   name: "khizra", 
//   age: 21, 
//   add : "lal masjid"
// }

// Object.seal(student)

// console.log(student)
// student.age = 28
// console.log(student)






// Create array of objects for users. Find user with highest age.

// let users = [
//   {name: "khizra", age: 21, status: "single"}, 
//   {name: "youman", age: 27, status: "single"}, 
//   {name: "amaan", age: 24, status: "married"}, 
//   {name: "omar", age: 24, status: "single"}
// ]

// let highest = users.reduce((user, max)=>{
//   return user.age > max.age ? user: max
// })

// console.log(highest)







// Scenario-Based Questions

// You have an array of users. Return only active users.

// let users = [
//   { name: "Khizra", age: 21, status: "active" },
//   { name: "Youman", age: 27, status: "inactive" },
//   { name: "Amaan", age: 24, status: "active" },
//   { name: "Omar", age: 24, status: "inactive" }
// ];

// let activeUsers = users.filter((user)=>{
//   return user.status == "active"
// })
// console.log(activeUsers)





// Calculate total revenue from orders array.

// let orders = [
//   { id: 1, product: "Laptop", price: 50000 },
//   { id: 2, product: "Mobile", price: 20000 },
//   { id: 3, product: "Keyboard", price: 2000 },
//   { id: 4, product: "Mouse", price: 1000 }
// ];

// let revenue = orders.reduce((total, order)=>{
//   return total =  total + order.price
// }, 0)

// console.log(revenue)





// Find second largest number in array.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8]

// let max = -Infinity
// let secondMax = -Infinity

// for(let i = 0;i< arr.length; i++){
//   if(arr[i] > max){
//     secondMax = max
//     max = arr[i]
//   } else if(arr[i] > secondMax && arr[i] !== max){
//     secondMax = arr[i]
//   } 
// }

// console.log(max)
// console.log(secondMax)






// Logic Building Questions sheet - 2

// Rotate array by k positions.

// let arr = [1, 2, 3, 4, 5, 6]

// let k = 2

// for(let i = 0; i < k; i++){
//   let rotate = arr[0]
//   for(let j = 0; j < arr.length-1; j++){
//     arr[j] = arr[j + 1]
//   }
//   arr[arr.length -1] = rotate
// }
// console.log(arr)





// Find longest word in sentence.

// let str = "I am learning JavaScript programming language";

// let words = str.split(" ")

// let longest = words[0]

// for(let i = 0; i < words.length; i++){
//   if(words[i].length > longest.length){
//     longest = words[i]
//   }
// }
// console.log("Longest:", longest)






// Check if two strings are anagrams.
// let str1 = "listen";
// let str2 = "silent";

// let sort1 = str1.toLowerCase().split("").sort().join("")
// let sort2 = str2.toLowerCase().split("").sort().join("")

// if(sort1 === sort2){
//   console.log("Both str are anagra")
// } else {
//   console.log("Nota  anagram")
// }






// Capitalize first letter of every word.

// let str = "i am learning javascript";

// let words = str.split(" ")

// for(let i = 0; i < words.length; i++){
//   let first = words[i].charAt(0).toUpperCase()
//   let rest = words[i].slice(1)
//   words[i] = first + rest
// }

// console.log(words.join(" "))





// Remove falsy values from array.


// let arr = [1, 0, "hello", false, "", 25, null, undefined, NaN];

// let newArr = []

// for(let i = 0; i < arr.length; i++){
//   if(arr[i]){
//     newArr.push(arr[i])
//   }
// }
// console.log(newArr)





// Convert array into object.

// let arr = ["apple", "banana", "mango"];

// let obj = {}
// for(let i = 0; i < arr.length; i++){
//   obj[i] = arr[i]
// }

// console.log(obj)






// Convert object into array.

// let obj = {
//   name: "Saood",
//   age: 22,
//   city: "Noida"
// };
// let arr = []

// for(let key in obj){
//   arr.push(obj[key])
// }
// console.log(arr)





// Find duplicate elements.

// let arr = [1, 2, 3, 2, 4, 5, 1, 6, 3];

// let newArr = []
// for(let i = 0; i < arr.length; i++){
//   if(!newArr.includes(arr[i])){
//     newArr.push(arr[i])
//   }
// }
// console.log(newArr)





// Merge two sorted arrays.
// let arr1 = [1, 3, 5, 7];
// let arr2 = [2, 4, 6, 8];
// console.log([...arr1, ...arr2])


// let temp = [arr1, ...arr2]
// console.log(temp)






// Create authentication validation functions.

// function validate(email, password) {
//   if(email.toLowerCase() === "khizra@gmail.com" && password.toLowerCase() === "test123"){
//     return "Authenticated"
//   } else {
//     return "Not authenticated"
//   }
// }
// console.log(
// validate("khizra@gmail.com", "test123"))






// Create OTP generator.

// let otp = Math.floor(1000 + Math.random() * 9999)
// console.log(otp)





// Create password strength checker.

// function passwordChecker(password) {
//   if(password.length < 6){
//     return "Weak"
//   }

//   let hasUppercase = /[A-Z]/.test(password)
//   let hasLowercase = /[a-z]/.test(password);
//   let hasNumber = /[0-9]/.test(password);
//   let hasSpecial = /[^A-Za-z0-9]/.test(password);

//   if(password.length >= 8 && hasUppercase && hasLowercase && hasNumber && hasSpecial){
//     return "Strong"
//   } else {
//     return "weak"
//   }
// }
// console.log(
// passwordChecker("khizra@123A"))




// Advanced Functional Programming





























// ===============================
// // JavaScript Beginner Practice Questions (Phase -2 ) Sheet - 2
// ===============================


// Swap the second and second-last element using indexing.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8]

// let temp = arr[1]
// arr[1] = arr[arr.length-2]
// arr[arr.length-2] = temp

// console.log(arr)






// 3. Multi-Dimensional Arrays

// Create a 2D array and print all first elements of inner arrays.

// let arr = [
//   [1, 2, 3], 
//   [4, 5, 6], 
//   [7, 8, 9]
// ]


// for(let i = 0; i < arr.length; i++){
//   console.log(arr[i][0])
// }


// let sum = 0
// for(let i = 0; i < arr.length; i++){
//   sum = sum + arr[i][i]
// }
// console.log(sum)




// Create a function that checks whether array length is even or odd.

// let arr = [1, 2, 3, 4, 5, 6, 7]

// function checkLength(arr) {
//   if(arr.length % 2 == 0){
//     console.log("Length is even")
//   } else {
//     console.log("Length is odd")
//   }
// }

// checkLength(arr)





// Add 3 new elements at the end of array.
// let arr = [1, 2, 3]
// arr.push(4, 5, 6)
// console.log(arr)







// Add elements dynamically inside loop from another array.

// let arr1 = [10, 20, 30, 40, 50];

// let arr2 = [];

// for(let i = 0; i < arr1.length; i++){
//   arr2.push(arr1[i])
// }
// console.log(arr2)







// Keep removing elements until array becomes empty.

// let arr = [1, 2, 3, 4, 5, 6, 7]

// while(arr.length > 0){
//   console.log(arr.pop())
// }
// console.log(arr)











// Insert multiple elements at beginning without replacing existing ones.

// let arr = ["khizra", "fatima", "ameena"]

// arr.unshift("youman", "tuba", "sundus")
// console.log(arr)






// Remove first element repeatedly until only 2 elements remain.

// let arr = ["khizra", "fatima", "ameena" ,"tuba", "sundus", "hania"]

// while (arr.length > 2) {
//   console.log(arr.shift())
// }
// console.log(arr)






// Remove 2 elements from middle of array. usin splice

// let arr = ["khizra", "fatima", "ameena" ,"tuba", "sundus", "hania"]

// arr.splice(2, 2)
// console.log(arr)





// Replace 3 middle elements with 5 new values.

// let arr = ["khizra", "fatima", "ameena" ,"tuba", "sundus", "hania"]

// arr.splice(1, 3, "A", "B", "C", "D", "E", "F")
// console.log(arr)




// Reverse an array using method.

// let arr = [1, 2, 3, 4]
// arr.reverse()
// console.log(arr)




// Sort numbers in ascending order.

// let arr = [3, 5, 2, 1, 6]
// arr.sort((a, b)=>{
//   return a - b
// })
// console.log(arr)




// Sort array so even numbers come first and odd later.

// let arr = [3, 5, 2, 1, 6, 8, 7]

// let even = arr.filter((a)=>{
//   return a % 2 == 0
// })

// let odd = arr.filter((a)=>{
//   return a % 2 !== 0
// })

// let newArr = [...even, ...odd]
// console.log(newArr)






// Create a copy excluding first and last element. slice()

// let arr = [3, 5, 2, 1, 6, 8, 7]

// let newArr = arr.slice(1, arr.length-1)
// console.log(newArr)




// Merge two arrays. using concat

// let arr1 = [1, 2, 3]
// let arr2 = [4, 5, 6]

// console.log(arr1 + "," + arr2)






// Check whether "apple" exists in array.
// let arr = ["apple", "mango", "banana"]
// console.log(arr.includes("apple"))






// Find index of "Rahul" in array.
// let arr = ["Rahul", "ramamn", "farman"]

// console.log(arr.indexOf("ramamn"))





// Convert array into comma separated string.

// let arr = ["a", "b", "c", "d"]
// console.log(arr.join(','))








// Print elements at only even indexes.

// let arr = [10, 20, 30, 40, 50, 60, 70];

// for(let i = 0; i < arr.length; i++){
//   if(i % 2 == 0){
//     console.log(arr[i])
//   }
// }








// 19. Reference Behaviour of Array

// Assign one array to another variable and modify second one.

// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = arr1

// console.log(arr1)
// console.log(arr2)

// arr2[0] = "hello"

// console.log(arr1)
// console.log(arr2)







































// =======================JavaScript Beginner Practice Questions (Phase -2 ) Sheet - 3======


// 1. forEach()

// let prices = [100, 250, 399, 499];
// let mark = "₹"

// prices.forEach((item)=>{
//   console.log(`${mark} ${item}`)
// })



// You are given an array of students.


// let students = [
//   { name: "Anubhav", marks: 85 },
//   { name: "Rahul", marks: 42 },
//   { name: "Aman", marks: 90 },
// ];


// students.forEach((student)=>{
//   if(student.marks > 50){
//     console.log("passs :", student)
//   } else {
//     console.log("fail :", student)
//   }
// })









// Convert all names into uppercase. MAP

// let names = ["anubhav", "rahul", "aman"];

// names.map((name)=>{
//   console.log(name.toUpperCase())
// })









// Create a new array where:

// - Every product has a new property `discountPrice`
// - Discount is 10%


// let products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Phone", price: 20000 },
// ];


// let updateProduct = products.map((product)=>{
//   let discountPrice = product.price - (product.price  * 10 / 100)

//   return {
//     ...product, 
//     discountPrice: discountPrice
//   }
// })

// console.log(updateProduct)











// Filter all even numbers.

// let nums = [1,2,3,4,5,6,7,8];

// let even = nums.filter((item)=>{
//   return item % 2 == 0
// })

// console.log(even)













// Return only active users.

// let users = [
//   { name: "Anubhav", active: true },
//   { name: "Rahul", active: false },
//   { name: "Aman", active: true },
// ];

// let activeOne = users.filter((item)=>{
//   return item.active
// })

// console.log(activeOne)










// Find total sum of array.
// let nums = [10,20,30,40];

// let total = nums.reduce((acc, curr)=>{
//   return acc + curr
// })

// console.log(total)







// Count frequency of elements.
// let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

// let obj = {}

// for(let i = 0; i < fruits.length; i++){
//   let fruit = fruits[i]
  
//   if(obj[fruit]){
//     obj[fruit]++
//   } else {
//     obj[fruit] = 1
//   }
// }
// console.log(obj)













// Find first number greater than 50.

// let nums = [20, 35, 60, 80];

// let greater = nums.find((item)=>{
//   return item > 50
// })
// console.log(greater)







// Find a user with username "admin".

// let users = [
//   { username: "rahul" },
//   { username: "admin" },
//   { username: "aman" }
// ];


// let user = users.filter((item)=>{
//   return item.username == "admin"
// })

// console.log(user)










// Find index of number 90.
// let nums = [10, 40, 90, 50];

// console.log(nums.indexOf(90))






// Find index of first failed student.

// let students = [
//   { name: "A", marks: 90 },
//   { name: "B", marks: 30 },
//   { name: "C", marks: 70 },
// ];

// let failedOne = students.findIndex((student)=>{
//   return student.marks < 40
// })

// console.log(failedOne)








// Check if any number is negative.
// let nums = [10, 20, -5, 40];

// let checkNegative = nums.some((item)=>{
//   return item < 0
// })

// console.log(checkNegative)







// Check if any product is out of stock.
// let products = [
//   { name: "Laptop", stock: 5 },
//   { name: "Phone", stock: 0 },
// ];


// let checkStock = products.some((product)=>{
//   return product.stock === 0
// })
// console.log(checkStock)










// Check if all numbers are positive.
// let nums = [10, 20, 30, 40];

// let checkPositive = nums.every((item)=>{
//   return item > 0
// })
// console.log(checkPositive)









// Check if all students passed.
// let students = [
//   { name: "A", marks: 80 },
//   { name: "B", marks: 45 },
//   { name: "C", marks: 60 },
//   { name: "D", marks: 10 },
// ];


// let checkPassed = students.every((item)=>{
//   return item.marks > 40
// })

// console.log(checkPassed)

























//=============== JavaScript Beginner Practice Questions (Phase -2 ) Sheet - 4=========

// Create an object for a student with:

// - name
// - age
// - course


// let obj = {
//   name: "Khizra", 
//   age: 21, 
//   course: "BCA"
// }

// console.log(Object.keys(obj)) //keys
// console.log(Object.values(obj)) //values
// console.log(Object.entries(obj)) //entries







// 2. Access Properties

// const car = {
//   brand: "BMW",
//   model: "M4",
//   year: 2022
// }

// console.log(car.brand)
// console.log(car.model)

// console.log(car["brand"])
// console.log(car["model"])





// 3. Update Object Value
// Change the age of a user from 20 to 25.

// const user = {
//   name: "Anubhav",
//   age: 20
// }

// user.age = 25
// console.log(user)








// 4. Add New Property
// Add a new property:

// let user = {
//   isAdmin : true
// }

// user.name = "khizra"
// console.log(user)









// // 5. Delete Property
// Remove the password property from the object.

// const account = {
//   username: "john",
//   password: "12345"
// }

// delete account.password
// console.log(account)








// Intermediate Level
// Write a function that returns how many properties an object has.

// let obj = {
//   name: "khizra", 
//   age: 21, 
//   course: "BCA"
// }


// function objCount(obj) {
//   let count = 0
//   for(let key in obj){
//     count++
//     console.log(key)
//   }
//   return count
// }

// console.log(objCount(obj))










// 7. Loop Through Object
// Print all keys and values from this object.

// const person = {
//   name: "Rahul",
//   age: 22,
//   city: "Delhi"
// }

// for(let entries in person){
//   console.log(entries, person[entries])
// }












// 8. Check Property Exists
// Check whether "email" exists inside an object or not.

// const person = {
//   name: "Rahul",
//   age: 22,
//   city: "Delhi"
// }


// console.log("email" in person)
// console.log("name" in person)










// Merge these two objects into one.
// const obj1 = { a: 1, b: 2 }
// const obj2 = { c: 3, d: 4 }

// console.log({...obj1, ...obj2})










// Convert this object into an array of key-value pairs.
// const user = {
//   name: "Aman",
//   age: 21
// }

// const result = Object.entries(user)
// console.log(result)










// // Problem Solving Level
// Find the student with highest marks.

// const students = {
//   Anubhav: 95,
//   Rahul: 82,
//   Aman: 90
// }

// let highest = 0
// let topper = ""

// function findHighest(students) {
//   for (let key in students) {
//     if (students[key] > highest) {
//       highest = students[key]
//       topper = key
//     }
//   }

//   return {
//     name: topper,
//     marks: highest
//   }
// }

// console.log(findHighest(students))





// Find total salary.

// const salaries = {
//   john: 1000,
//   alex: 2000,
//   bob: 1500
// }

// let sum = 0
// for(let value in salaries){
//   sum += salaries[value]
// }
// console.log(sum)





// 13. Nested Object Access
// const user = {
//   name: "Anubhav",
//   address: {
//     city: "Bhopal",
//     pincode: 462001
//   }
// }

// console.log(user.address.city)
// console.log(user.address.pincode)










// 14. Object Method Practice
// Create an object with:

// - name
// - marks
// - method called `getResult`


// let obj = {
//   name: "khizra", 
//   marks : 80, 
//   getResult: () =>{
//     console.log("invoke function")
//   }
// }

// if(obj.marks > 40){
//   console.log("PASS")
// } else {
//   console.log("FAIL")
// }












// Count frequency of each character.

// let arr = "banana"

// let freq = {}

// for(let i = 0; i < arr.length; i++){
//   let chr = arr[i]

//   if(freq[chr]){
//     freq[chr]++
//   } else {
//     freq[chr] = 1
//   }
// }
// console.log(freq)













// Group users by age.

// const users = [
//   { name: "A", age: 20 },
//   { name: "B", age: 21 },
//   { name: "C", age: 20 }
// ]

// let obj = {}

// for(let prop of users){
//   if(obj[prop.age]){
//     obj[prop.age].push(prop)
//   } else {
//   obj[prop.age] = [prop]
//   }
// }
// console.log(obj)












// Remove duplicate objects from array based on id.
// let arr = [
//   {id:1,name:"A"},
//   {id:2,name:"B"},
//   {id:1,name:"A"}
// ]

// let arr2 = []

// for(let obj of arr){
//   if(!arr2.some(item => item.id === obj.id)){
//     arr2.push(obj)
//   }
// }
// console.log(arr2)









/*==============================================
 JavaScript Practice Task – Beginner Friendly
===============================================
*/

// continured in prectice file---------->



