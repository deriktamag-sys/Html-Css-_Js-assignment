// DOM MANIPULATION — Q1 to Q10

// Q1. Select the heading and change its text on click.
document.getElementById("changeTextBtn")
.addEventListener("click",()=>{
 document.getElementById("welcomeHeading")
 .textContent="Welcome to JavaScript DOM!";
});

// Q2. Change paragraph background colour using style.backgroundColor.
const colorParagraph=document.getElementById("colorParagraph");
document.getElementById("redBtn").addEventListener("click",()=>colorParagraph.style.backgroundColor="red");
document.getElementById("greenBtn").addEventListener("click",()=>colorParagraph.style.backgroundColor="green");
document.getElementById("blueBtn").addEventListener("click",()=>colorParagraph.style.backgroundColor="blue");

// Q3. Toggle password input type between password and text.
document.getElementById("togglePasswordBtn").addEventListener("click",function(){
 const field=document.getElementById("password");
 if(field.type==="password")
    {
        field.type="text";this.textContent="Hide Password";

    }
 else{
    field.type="password";this.textContent="Show Password";
}
});

// Q4. Read input value and display a greeting.
document.getElementById("submitNameBtn").addEventListener("click",()=>{
 const name=document.getElementById("studentName").value.trim();
 document.getElementById("greetingOutput").textContent=name?`Hello, ${name}! Welcome to the class.`:"Please enter a name.";
});

// Q5. Counter functions update the heading after each operation.
let count=0;
function updateCount(){document.getElementById("countDisplay").textContent=count;}
function increment(){count++;updateCount();}
function decrement(){count--;updateCount();}
function reset(){count=0;updateCount();}
document.getElementById("incrementBtn").addEventListener("click",increment);
document.getElementById("decrementBtn").addEventListener("click",decrement);
document.getElementById("resetBtn").addEventListener("click",reset);

// Q6. Switch the local cat illustration to a dog illustration.
const animalImage=document.getElementById("animalImage");
// Small embedded SVG illustrations keep both image sources available offline.
const catImage="data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(
 '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140"><rect width="180" height="140" rx="14" fill="#fff1dc"/><path d="M42 55L35 15L72 38M138 55L145 15L108 38" fill="#d99a62" stroke="#754b32" stroke-width="5"/><circle cx="90" cy="75" r="52" fill="#e9b77f" stroke="#754b32" stroke-width="5"/><circle cx="70" cy="68" r="5"/><circle cx="110" cy="68" r="5"/><path d="M82 88Q90 96 98 88M90 88V96M90 96Q80 106 73 98M90 96Q100 106 107 98" fill="none" stroke="#754b32" stroke-width="3"/><path d="M42 86L15 80M43 96L16 102M138 86L165 80M137 96L164 102" stroke="#754b32" stroke-width="2"/></svg>'
);
const dogImage="data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(
 '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140"><rect width="180" height="140" rx="14" fill="#e5f1ff"/><path d="M48 42Q12 25 22 90Q30 120 62 96M132 42Q168 25 158 90Q150 120 118 96" fill="#9b673e" stroke="#583b2b" stroke-width="5"/><circle cx="90" cy="74" r="51" fill="#d9a36e" stroke="#583b2b" stroke-width="5"/><circle cx="70" cy="65" r="5"/><circle cx="110" cy="65" r="5"/><ellipse cx="90" cy="88" rx="13" ry="9" fill="#583b2b"/><path d="M90 97Q80 110 70 101M90 97Q100 110 110 101" fill="none" stroke="#583b2b" stroke-width="3"/></svg>'
);
animalImage.src=catImage;
document.getElementById("changeImageBtn").addEventListener("click",()=>{
 const showingCat=animalImage.alt==="Cat image";
 animalImage.src=showingCat?dogImage:catImage;
 animalImage.alt=showingCat?"Dog image":"Cat image";
});

// Q7. Create an li element and append it to the ul.
document.getElementById("addItemBtn").addEventListener("click",()=>{
 const input=document.getElementById("newItemInput"), value=input.value.trim();
 const message=document.getElementById("listMessage");
 if(!value){message.textContent="Please enter an item first.";return;}
 const li=document.createElement("li");li.textContent=value;
 document.getElementById("itemList").appendChild(li);input.value="";message.textContent="Item added.";
});

// Q8. Remove the last list item safely.
document.getElementById("removeStudentBtn").addEventListener("click",()=>{
 const list=document.getElementById("studentList"),message=document.getElementById("removeMessage");
 if(list.lastElementChild){list.lastElementChild.remove();message.textContent="Last student removed.";}
 else{message.textContent="The list is already empty.";}
});

// Q9. Validate required fields, name length, email @ and password length.
document.getElementById("registrationForm").addEventListener("submit",event=>{
 event.preventDefault();
 const name=document.getElementById("regName").value.trim();
 const email=document.getElementById("regEmail").value.trim();
 const password=document.getElementById("regPassword").value;
 const message=document.getElementById("validationMessage");
 let error="";
 if(!name||!email||!password.trim())error="Error: All fields must be filled.";
 else if(name.length<3)error="Error: Name must contain at least 3 characters.";
 else if(!email.includes("@"))error="Error: Email must contain @.";
 else if(password.length<6)error="Error: Password must contain at least 6 characters.";
 if(error){message.textContent=error;message.className="error";}
 else{message.textContent="Registration Successful!";message.className="success";}
});

// Q10. Apply the requested inline CSS styles.
document.getElementById("applyStyleBtn").addEventListener("click",()=>{
 document.getElementById("domHeading").style.color="blue";
 const paragraph=document.getElementById("styledParagraph");
 paragraph.style.backgroundColor="lightgray";
 paragraph.style.fontSize="20px";
 paragraph.style.fontWeight="bold";
});
