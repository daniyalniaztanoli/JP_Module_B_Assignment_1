// q no 1

// let mark1 = parseFloat(prompt("Enter First Sub Marks"));
// let mark2 = parseFloat(prompt("Enter Second Sub Marks"));

// if (isNaN(mark1) || isNaN(mark2)) {
//     console.log("Error : Please Enter Numeric Values");
// }

// else if (
//     mark1 < 0 || mark1 > 100 ||
//     mark2 < 0 || mark2 > 100
// ) {
//     console.log("Please Enter Number Between 0 to 100");
// }

// else if (mark1 < 40 || mark2 < 40) {
//     console.log("Result : Fail");
// }

// else {
//     let average = (mark1 + mark2) / 2;

//     if (average >= 75) {
//         console.log(`Result : Excellent\n${average}%`);
//     }
//     else if (average >= 60) {
//         console.log(`Result : Good\n${average}%`);
//     }
//     else if (average >= 50) {
//         console.log(`Result : Pass\n${average}%`);
//     }
//     else {
//         console.log(`Result : Fail\n${average}%`);
//     }

//     if (mark1 > 85 && mark2 > 85) {
//         console.log("Outstanding Performance");
//     }
// }

// q no 2 

// let storedUsername = "admin";
// let storedUserPass = "1234";

// let attempt = 0;

// let username = prompt("Enter Your username");

// if(username !== storedUsername){
//     console.log("Access Denied");
// }
// else{
//     while(attempt < 3){
//         let userpass = prompt("Enter Your Password");
//         if(userpass === storedUserPass){
//             if(attempt === 0 ){
//                 console.log("Login success");
//             }
//             else{
//                 console.log("Welcome Back");
//             }
//             break;
//         }
//         else{
//             attempt++;
//             console.log("Incorrect Password");
//         }
//         if(attempt > 2){
//             console.log("To Many Attempts");
//         }
//     }

// }

// qno 3

// let products = {
//     laptop: 10000,
//     phone: 8000,
//     mouse: 1500
// };

// let product = prompt("Enter product name:").toLowerCase().trim();

// if (!(product in products)) {
//     console.log("Product not available");
// } else {
//     let price = products[product];
//     let total = price;

//     if (price > 4000) {
//         console.log("Premium Product Selected");
//     }
//     // If the total amount is greater than 5000, a 15% discount is applied.
//     if (total > 5000) total *= 0.85;
//     // If the total amount is greater than 3000, a 10% discount is applied.
//     else if (total > 3000) total *= 0.90;

//     console.log("Final Bill:", total);
// }

// qno 4

// let Hours = Number(prompt("Please Enter your Total Working Hours"));

// if(isNaN(Hours) || Hours < 0 || Hours > 24){
//     console.log("Invalid Hours");
// } else{
//     if(Hours >= 8){
//         console.log("Full Working Day Present");
//     }
//     else if(Hours >= 4){
//         console.log("Partially working ");
//     }
//     else{
//         console.log("Absent");
//     }
//     if(Hours >= 9){
//         let Overtime = Hours - 8;
//         console.log("Overtime detected");
//         console.log(`Overtime = ${Overtime} Hours`);
//     }
// }
// qno 5

// let password = prompt("Please Enter The Password");

// if(password.length < 6){
//     console.log("Weak Password");
// }
// else{
//     let hasletter = /[a-zA-Z]/.test(password);
//     let hasnumber = /[0-9]/.test(password);

//     if(hasletter && hasnumber){
//         console.log("Strong Password");
//     }else if(hasnumber){
//         console.log("Medium Password");
//     }

//     if(password.includes(123)){
//         console.log("Please Avoid Common Password");
//     }
// }


// qno 6

// let Balance = 9000;
// let amount = Number(prompt("Please Enter Deposit Amount"));

// if(isNaN(amount) || amount <= 0){
//     console.log("Invalid Amount");
// }
// else{
//     Balance += amount;

//     if(amount > 20000){
//         console.log("Large Deposit is Detected");
//     }
//     if(Balance > 10000){
//         console.log("High Amount Balance")
//     }
//     console.log(`Updated Balance ${Balance}`);
// }

// qno 7


// let Days = Number(prompt("Please Enter Your Present Days"));

// if((isNaN(Days)) || Days < 0 || Days > 30){
//     console.log("Error Invalid Number You Entered");
// } else{
//     let percentage = (Days / 30) * 100;

//     if(percentage >= 75)console.log("Eligible");
//     else if(percentage >= 50)console.log("Warning");
//     else console.log("Not Eligible");

//     if(Days === 30){
//         console.log("Perfect Attendence");
//     }
// }

// qno 8

// let brands = ['vivo' , 'oppo' , 'qmobile' , 'samsung' , 'apple'];
// let prices = {
//     "qmobile" : 8000,
//     "vivo" : 10000,
//     "oppo" : 15000,
//     "samsung" : 50000,
//     "apple" : 70000
// }

// let brand = prompt("Enter Brand Name");

// if(!brands.includes(brand)){
//     console.log("Brand is Not Available");
// } else{
//     let price = prices[brand];

//     console.log(`Price : ${price}`);


//     if(price > 45000)console.log("High-End Device");
//     else if(price >= 25000)console.log("Mid-Range Device");
//     else console.log("Budget Device");

//     if(brand === brands[0]){
//         console.log("Top Selling Brand");
//     }
// }
// qno 9

// let score = 0;

// let answers = ["a", "b", "c"];

// for (let i = 0; i < 3; i++) {
//     let userAns = prompt(`Question ${i + 1}:`);

//     if (userAns === answers[i]) {
//         score++;
//     }
// }

// if (score === 3) {
//     console.log("Excellent Performance");
//     console.log("Perfect Score");
// } else if (score === 2) console.log("Good Job");
// else if (score === 1) console.log("Needs Improvement");
// else console.log("Try Again");

// qno 10

// let p1 = Number(prompt("Enter price of Item 1 :"));
// let p2 = Number(prompt("Enter price of Item 2 :"));
// let p3 = Number(prompt("Enter price of Item 3 :"));

// if(p1 <= 0 || p2 <= 0 || p3 <= 0 ||isNaN(p1 && p2 && p3)){
//     console.log("Inavlid Input");
// } else{

//     let total =  p1 + p2 + p3;
//     let originaltotal = total;


//     if( (p1 || p2 || p3) > 2000){
//         console.log("Expensive Item included");
//     }

//     if(total > 5000) total *= 0.85;
//     else if(total > 3000) total *= 0.90;

//     let discount = originaltotal - total;

//     console.log(`Final Bill ${total.toFixed(2)} \n Discount you got ${discount.toFixed(2)}`);
// }