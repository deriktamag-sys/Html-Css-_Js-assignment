// OBJECT MANIPULATION — Q1 to Q10
function runObjectQuestions() {
 console.clear();
 // Q1. Create and display student object.
 console.log("Q1. Student:");
 let student={name:"Ram",age:20,section:"A",course:"JavaScript"}; 
 console.log(student);

 // Q2. Display employee name and salary only.
 console.log("\nQ2. Employee:");
 let employee={name:"John",age:25,salary:30000,department:"IT"};

 console.log("Name:",employee.name,"Salary:",employee.salary);

 // Q3. Add publisher and pages properties.
 console.log("\nQ3. Book:");
 let book={title:"JavaScript Basics",author:"David",price:500};
 book.publisher="ABC Publication"; book.pages=250;
 console.log(book);

 // Q4. Update mobile price and colour.
 console.log("\nQ4. Mobile:");
 let mobile={brand:"Samsung",model:"Galaxy A15",price:25000,color:"Black"};
 mobile.price=30000; mobile.color="Blue"; console.log(mobile);

 // Q5. Delete car colour.
 console.log("\nQ5. Car:");
 let car={brand:"Toyota",model:"Corolla",year:2022,color:"White"};
 delete car.color; 
 console.log(car);

 // Q6. Check whether email property exists using in.
 console.log("\nQ6. Email property:");
 let user={username:"admin",email:"admin@gmail.com",password:"12345"};
 console.log("email" in user ? "Email property exists" : "Email property does not exist");

 // Q7. Display property names and values with for...in.
 console.log("\nQ7. Product:");
 let product={name:"Laptop",brand:"Dell",price:80000,quantity:5};
 for(let key in product)
     console.log(key+": "+product[key]);

 // Q8. Calculate shopping cart total with for...in.
 console.log("\nQ8. Shopping cart:");
 let shoppingCart={laptop:80000,mouse:1500,keyboard:2500,headphones:3000}, total=0;
 for(let key in shoppingCart) total+=shoppingCart[key];
 console.log("Total Price:",total);

 // Q9. Ask user for a new address and update object.
 console.log("\nQ9. Updated address:");
 let addressStudent={name:"Ram",age:20,section:"A",address:"Kathmandu"};
 let newAddress=prompt("Q9 — Enter the student's new address:");
 if(newAddress!==null && newAddress.trim()!=="") addressStudent.address=newAddress.trim();
 console.log(addressStudent);

 // Q10. Check whether marks meet the pass mark of 40.
 console.log("\nQ10. Student result:");
 let resultStudent={name:"Hari",age:21,section:"B",marks:85};
 console.log(resultStudent.marks>=40 ? "Student Passed" : "Student Failed");
 console.log("\nAll compulsory object questions completed.");
}
