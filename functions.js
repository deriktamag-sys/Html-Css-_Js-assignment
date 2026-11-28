// FUNCTIONS — Q1 to Q10
// Q1. Create and call a function.
function greet()
{
    console.log("Welcome to JavaScript Programming!");
}

// Q2. Function with a name parameter.
function displayName(name)
{
    console.log(`Hello, ${name}! Welcome to the class.`);
}

// Q3. Add two parameters and display their sum.
function addNumbers(a,b)
{
    console.log("Sum:",a+b);
}

// Q4. Display the square of a number.
function findSquare(number)
{console.log("Square:",number*number);

}

// Q5. Return the area of a rectangle.
function calculateArea(length,width)
{
    return length*width;
}

// Q6. Check even or odd using the modulus operator.
function checkEvenOdd(number)
{
    if(number%2===0) 
        console.log("Even Number");
    else
         console.log("Odd Number");
}

// Q7. Display the largest of two numbers or equality message.
function findLargest(a,b){
 if(a>b) 
    console.log("Largest Number:",a);
 else if(b>a) 
    console.log("Largest Number:",b);
 else
    console.log("Both numbers are equal.");
}

// Q8. Return the sum of array elements.
function calculateSum(numbers)
{
    let sum=0;
    for(let i=0;i<numbers.length;i++)
        sum+=numbers[i];
    return sum;
}

// Q9. Return grade; also reject marks outside 0–100.
function calculateGrade(marks){
 if(marks<0||marks>100||Number.isNaN(marks)) return "Invalid marks";
 if(marks>=90)
    return "A+";
 else if(marks>=80)
    return "A";
 else if(marks>=70)
    return "B";
 else if(marks>=60)
    return "C";
 else if(marks>=50)
    return "D";
 else 
    return "F";
}

// Q10. Arrow function returning multiplication.
const multiplyNumbers=(a,b)=>{return a*b;};

function runFunctionQuestions(){
 console.clear();
 console.log("Q1.");
 greet();
 console.log("\nQ2.");
 displayName("Ram");
 console.log("\nQ3.");
 addNumbers(10,20);
 console.log("\nQ4.");
 findSquare(5);
 console.log("\nQ5.");
 let area=calculateArea(10,5);
 console.log("Area:",area);
 console.log("\nQ6.");
 checkEvenOdd(8);
 checkEvenOdd(7);
 console.log("\nQ7.");
 findLargest(25,40);
 findLargest(30,30);
 console.log("\nQ8.");
 let result=calculateSum([10,20,30,40,50]);
 console.log("Total Sum:",result);
 console.log("\nQ9.");
 console.log("Student Grade:",calculateGrade(85));console.log("Invalid example:",calculateGrade(105));
 console.log("\nQ10.");
 console.log("Multiplication:",multiplyNumbers(5,4));
 console.log("\nAll compulsory function questions completed.");
}
