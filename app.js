// QUE NO:01
// var cityName = prompt("What is your city?");
// if (cityName === "Karachi") {
//     alert("Welcome to the city of lights");
// }

// QUE NO:02
// var gender = prompt("What is your gender?");
// if (gender === "Male") {
//     alert("Good Morning Sir");
// }
// if (gender === "Female") {
//     alert("Good Morning Ma`am");
// }

// QUE NO:03
// var signalColors = prompt("Type road signal traffic colors:");
// if (signalColors === "Red") {
//     console.log("Must Stop");
// } else if (signalColors === "Yellow") {
//     console.log("Ready to move");
// } else if (signalColors === "Green") {
//     console.log("Move now");
// } else {
//     console.log("Invalid Color");
// }

// QUE NO:04
// var remainingFuel = +prompt("How much fuel is remaining in your car, tell us in litres?");
// if (remainingFuel >= 0.25) {
//     alert("Please refill the fuel in your car");
// }

// QUE NO:05
// var a = 4;
// if (++a === 5) {
//     alert("Given condition for variable a is true!");
// }
// var b = 82;
// if (b++ === 83) {
//     alert("Given condition for variable b is true!");
// }
// var c = 12;
// if (c++ === 13) {
//     alert("Condition 1 is true!");
// }
// if (c === 13) {
//     alert("Condition 2 is true!");
// }
// if (++c < 14) {
//     alert("Condition 3 is true!");
// }
// if (c === 14) {
//     alert("Condition 4 is true!");
// }

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }
// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }
// if (materialCost < laborCost) {
//     alert("laborCost is smaller than materialCost");
// }

// QUE NO:06
// var sub1 = +prompt("Enter marks for subject 1:");
// var sub2 = +prompt("Enter marks for subject 2:");
// var sub3 = +prompt("Enter marks for subject 3:");
// var totalMarks = 300;
// var obtainedMarks = sub1 + sub2 + sub3;
// var percentage = (obtainedMarks * totalMarks) / 100;
// var grade;
// var remarks;
// if(percentage>=80){
//     grade ="A-one";
//     remarks = "Excellent";
// }else if(percentage>=70){
//     grade ="A";
//     remarks = "Good";
// }else if(percentage>=60){
//     grade ="B";
//     remarks = "You need to improve";
// }else {
//     grade ="Fail";
//     remarks = "Sorry";
// }
// console.log("Total Marks: " + totalMarks);
// console.log("Marks Obtained: " + obtainedMarks);
// console.log("Percentage: " + percentage);
// console.log("Grade: " + grade);
// console.log("Remarks: " + remarks);

// QUE NO:07
var secretNumber = 7;
var guess = +prompt("Guess the secret number between (1-10):");

if (guess === secretNumber) {
    console.log("Bingo! Correct answer");
} else if (guess + 1 === secretNumber) {
    console.log("Close enough to the correct answer");
} else {
    console.log("Wrong guess");
}

// QUE NO:08
var num = +prompt("Enter a number:");
if (num % 3 === 0) {
    console.log(num + " is divisible by 3");
} else {
    console.log(num + " is not divisible by 3");
}

// QUE NO:09
var num = +prompt("Enter a number:");
if (num % 2 === 0) {
    console.log(num + " is even");
} else {
    console.log(num + " is odd");
}

// QUE NO:10
var Tem = +prompt("Enter temperature:");
if (Tem  > 40) {
    console.log("It is too hot outside.");
} else if (Tem  > 30) {
    console.log("The Weather today is Normal.");
} else if (Tem  > 20) {
    console.log("Today's Weather is cool.");
} else if (Tem  > 10) {
    console.log("OMG! Today's weather is so Cool.");
}

// QUE NO:11
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operators = prompt("Enter operation (+, -, *, /, %):");
var result;

if (operators === "+") {
    result = num1 + num2;
} else if (operators === "-") {
    result = num1 - num2;
} else if (operators === "*") {
    result = num1 * num2;
} else if (operators === "/") {
    result = num1 / num2;
} else if (operators === "%") {
    result = num1 % num2;
} else {
    console.log("Invalid operation");
}

if (result !== undefined) {
    console.log("Result: " + result);
}
