// ARRAY MANIPULATION  Q1 to Q10
function runArrayQuestions() {
 console.clear();

 // Q1. Display five student names with a for loop.
 console.log("Q1. Student names:");
 let students=["Ram","Sita","Hari","Gita","John"];
 for(let i=0;i<students.length;i++)
    console.log(students[i]);

 // Q2. Add a fruit entered by the user with push().
 console.log("\nQ2. Add a fruit:");
 let fruits=["Apple","Banana","Mango","Orange","Grapes"];
 let fruit=prompt("Q2 — Enter a fruit to add:");
 if(fruit!==null && fruit.trim()!=="") 
    fruits.push(fruit.trim());
 console.log("Updated fruits:",fruits);

 // Q3. Remove the last number with pop().
console.log("\nQ3. Remove last element:");
let sixNumbers=[10,20,30,40,50,60];
sixNumbers.pop(); 
console.log(sixNumbers);

 // Q4. Remove the first city with shift().
 console.log("\nQ4. Remove first city:");
 let cities=["Kathmandu","Pokhara","Lalitpur","Bhaktapur","Dharan"]; 
 cities.shift(); 
 console.log(cities);

 // Q5. Add a language at the beginning with unshift().
 console.log("\nQ5. Add language at beginning:");
 let languages=["Python","Java","C","C++"]; 
 languages.unshift("JavaScript"); 
 console.log(languages);

 // Q6. Search for a name with includes().
 console.log("\nQ6. Search student:");
 let names=["Ram","Sita","Hari","Gita","John","Asha","Mina","David"];
 let search=prompt("Q6  Enter a student name:");
 console.log(search!==null && names.includes(search.trim()) ? "Student Found" : "Student Not Found");

 // Q7. Calculate sum using a for loop.
 console.log("\nQ7. Sum:");
 let numbers=[10,20,30,40,50], sum=0;
 for(let i=0;i<numbers.length;i++) 
    sum+=numbers[i];
 console.log("Total Sum:",sum);

 // Q8. Find largest number by comparison.
 console.log("\nQ8. Largest:");
 let values=[12,45,7,89,23,56,10], largest=values[0];
 for(let i=1;i<values.length;i++) 
    if(values[i]>largest) 
        largest=values[i];
 console.log("Largest Number:",largest);

 // Q9. Replace third subject (index 2).
 console.log("\nQ9. Update subject:");
 let subjects=["Mathematics","English","Science","Computer","Database"];
 subjects[2]="JavaScript"; console.log(subjects);

 // Q10. Reverse an array.
 console.log("\nQ10. Reverse:");
 let reverseNumbers=[10,20,30,40,50]; 
 reverseNumbers.reverse(); 
 console.log(reverseNumbers);
 console.log("\nAll compulsory array questions completed.");
}
