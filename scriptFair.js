//#------SHERYIANS JS PROBLEMS---------
//==================================
// ##list 1 - JavaScript Beginner Practice Questions (Phase -1)
// ==================================


// 1. @Strings--------------------

// 34.	Create a string and print its length.

// let str = "strig"
// console.log(str.length)




// 35.	Convert a string into uppercase.

// let str = "string"
// console.log(str.toUpperCase())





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







