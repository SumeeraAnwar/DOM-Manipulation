// JS DOM-Manipulation 

// Instructions:
// ● Use document.querySelector() to select elements from the HTML.
// ● Use .value to get input values.
// ● Use .innerHTML or .style to update content or styles.


// Questions: 1 Select a paragraph with id "message" and change its text to "Welcome!".

const para = document.getSelection("#message");
message.innerHTML = "Welcome!";



// Question : 2 Get the value from an input with id "nameInput" and display it inside a div with id "result".

function showme() {
    let input = document.querySelector("#nameInput");
    let namevalue = input.value;
    document.querySelector("#result").innerHTML = "Hello," + namevalue + "!";
}

// Question : 3 When a button is clicked, change the background color of a section with id "container" to light blue.
function changebg() {
    let changeColor = document.querySelector("#container");
    // let borderchange = document.querySelector("#container");
    // let padding = document.querySelector("#container");
    changeColor.style.backgroundColor = "lightblue";
    changeColor .style.border = '4px solid purple';
    changeColor .style.padding = '40px'
    // changeColor.style.borderradius = '20px';
}

// Question : 4 Select a heading (h1) with id "mainTitle" and change its color to red.
function changeheadingcolor() {
    let color = document.querySelector("#mainTitle");
    color.style.color = "red"
}

// Question : 5 Get the number from an input with id "num1" and show it inside a paragraph with id "output".
function shownumber() {
    let number = document.querySelector("#num1").value;
    let para = document.querySelector("#output");
    para.innerHTML = "Your Number :" + number;
}


// Question : 6 Select a button with class "submit-btn" and log "Button Clicked" to the console when it's clicked.
let submit = document.querySelector(".submit-btn");

submit.onclick = function() {
  console.log("Button Clicked");
}



// Question : 7 Get values from two inputs with ids "first" and "second", add them (as numbers), and show the result in a span with id "sum".

function totalnumber() {
    let number1 = document.querySelector("#first").value;
    let number2 = document.querySelector("#second").value;

    let total = Number(number1) + Number(number2);
    document.querySelector("#sum").innerHTML = total;
}

// Question: 8 Change the text of a paragraph with class "description" to "Updated successfully".

function updatetext() {
    let para = document.querySelector(".description");
    para.innerHTML = "Updated successfully";
    para.style.backgroundColor = "green";
}

// Question : 9 Select a div with id "box" and set its width to 200px and background color to green.

function widthcolor() {
    let changing = document.querySelector("#box");
    changing.style.width = '200px';
    changing.style.backgroundColor = "green";
    changing.style.color = "red";
    changing.style.padding = "20px"
}


// Question :10 Get the email entered in an input with id "email" and print it in the console.

function emailshow() {
    let input = document.querySelector("#email");
    let getvalue = input.value;
    console.log(getvalue);
}

// Question:11 Select a paragraph and update its font size to 24px.
let paragraph = document.querySelector("#fontupdate");

paragraph.style.fontSize = '24px';
paragraph.style.border = '2px solid red';
paragraph.style.padding = '20px';


// Question:12 On button click, get a name from input "fullName" and set the text "Hello, [name]" inside a div "greeting".

function greetingshow(){
    let input = document.querySelector("#fullname");
    // get value 
    getvalue = input.value;
    
    let greetingdiv = document.querySelector("#greeting");
    greetingdiv.innerHTML = "Hello!" + " " + getvalue;
}


// Question:13 Select an image with id "profilePic" and change its src to another image URL.

    let image = document.querySelector("#profilePic");
    image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJc2b_bJAY5V-4bScHmBOLrGVTQu7VxqDbFg&s"


// Question:14 Change the text color of all elements with class "highlight" to orange. (Hint: You’ll need querySelectorAll for multiple)?
    
// function textcolor(){
//     let elements = document.querySelectorAll(".highlight");
//     elements.style.color="orange"; 
// }
let elements = document.querySelectorAll(".highlight");
elements.forEach(function(textcolor){
    textcolor.style.color = "orange";
});



// Question: 15 Select a checkbox with id "agree" and check whether it is checked or not, then display "Agreed" or "Not Agreed" in a paragraph.

function agrement(){
    let checkbox = document.querySelector("#agree");
    let para = document.querySelector("#result");
    if (checkbox.checked){
        para.innerHTML = "Agreed";
    }else {
        para.innerHTML = "Not agreed";
    }

}

// Question : 16 Get the selected value from a dropdown (select element) with id "options" and display it in "selectedValue" span.

function selectdropdown(){
    let option = document.querySelector("#options").value;

    document.querySelector("#selectedValue").innerHTML= option;
   
}


// Question: 17 When a button is clicked, show the current date and time inside a paragraph with id "dateTime".

 function showdt() {
    let currentdate = new Date();
    let para = document.querySelector("#datetime");
    para.innerHTML = currentdate.toLocaleString(); // clean format
  }


//   Question:18 Select a paragraph with id "togglePara" and hide it (set display: none).

function hidepara(){
    let para = document.querySelector("#togglePara");
    para.style.display = "none";
}


// Question :19 Get a user’s age from an input with id "age" and display "Eligible" if age >= 18, selse "Not Eligible" in a span.

   function checkEligibility() {
      let userAge = document.querySelector("#age").value;
      let resultSpan = document.querySelector("#result");

      if (userAge >= 18) {
        resultSpan.innerHTML = "Eligible";
      } else {
        resultSpan.innerHTML = "Not Eligible";
      }
    }

// Question: 20 When a button is clicked, clear the value of an input with id "searchBox".
 
function clicked(){
    let input = document.querySelector("#searchBox");
    input.value =" ";
}