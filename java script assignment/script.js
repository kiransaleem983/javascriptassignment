// Question 1: Grading System
let marks = Number(prompt("Enter your marks (0-100):"));

if (marks >= 90 && marks <= 100) 
    {console.log("Grade: A+");}
 else if (marks >= 80) 
    {console.log("Grade: A");}
 else if (marks >= 70) 
    {console.log("Grade: B");}
 else if (marks >= 60) 
    {console.log("Grade: C");}
 else if (marks >= 50) 
    {console.log("Grade: D");}
 else 
   { console.log("Fail");}


// Question 2: Even or Odd Checker
let num = Number(prompt("Enter a number:"));

if (num % 2 === 0) 
    {console.log("Even Number");}
 else 
    {console.log("Odd Number");}


// Question 3: Multiplication Table
let table = Number(prompt("Enter a number for table:"));

for (let i = 1; i <= 10; i++) 
    {console.log(table + " x " + i + " = " + (table * i));}


// Question 4: Sum of Natural Numbers
let N = Number(prompt("Enter N value:"));
let sum = 0;

for (let i = 1; i <= N; i++) 
    {sum = sum + i;}


console.log("Sum = " + sum);

// Question 5: Largest of Three Numbers
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let num3 = Number(prompt("Enter third number:"));

if (num1 >= num2 && num1 >= num3) 
    {console.log(num1);}
 else if (num2 >= num1 && num2 >= num3) 
    {console.log(num2);}
 else 
    {console.log(num3);}
