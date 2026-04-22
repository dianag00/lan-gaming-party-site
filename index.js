/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
let themeButton = document.getElementById("theme-button"); // we create a variable to store our theme button


// Step 2: Write the callback function
const toggleDarkMode = () => { 
  document.body.classList.toggle("dark-mode"); // adds the class dark-mode to the body of our HTML document
  // document.body.classList.toggle is a function in JS that is used to add or 
  // remove a CSS class from the body element of a webpage. Primarily used for implementing global state changes 
  // such as switching between dark mode and light mode.

  // The "toggle" method is a way to add or remove a class from an element, without having to keep track
  // of what the current state is. If the class is already present, it will be removed. If the class
  // is not present, it will be added. 

  // We're adding a .dark-mode class, which we can use as a CSS selector to change the appearance of our webapge. 
  
}

// Step 3: Register a 'click' event listener for the theme button,
//             and tell it to use toggleDarkMode as its callback function
themeButton.addEventListener("click", toggleDarkMode); // when some event occurs, in our case when we click, we will execute the toggleDarkMode function.




/*** Form Handling ***
  
  Purpose:
  - When the user submits the RSVP form, the name and state they 
    entered should be added to the list of participants.

  When To Modify:
  - [ ] Project 6 (REQUIRED FEATURE)
  - [ ] Project 6 (STRETCH FEATURE) 
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: Add your query for the submit RSVP button here
let submitForm = document.getElementById("rsvp-button"); // we've queried for the button here

const addParticipant = (event) => { // this is the function we'll use to trigger the eventListener
  
    // Step 2: Write your code to manipulate the DOM here (using javascript to change what's displayed on the page)
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let handheld = document.getElementById("handheld").value;
    let city = document.getElementById("city").value;
    // we use .value to obtain the value from the above ids.
    
    let paragraph = document.createElement("p"); // we'll create a variable to save the paragraph element to
    paragraph.textContent = "🎮 " + name + " from " + city + " has joined the party.";

    // now we'll use a DOM method to find the rsvp-participants div, and add our new p element to it:
    let rsvpParticipants = document.getElementsByClassName("rsvp-participants")[0]; // we need to use .getElementsByClassName followed by an index so that we choose the appropriate element from the class since getElementsByClassName returns an array of elements
    rsvpParticipants.append(paragraph);
}





/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function

const validateForm = (event) => {

  event.preventDefault();

  
  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements; // gives us a collection of all the input elements inside the form

  for (let i = 0; i < rsvpInputs.length; i++) {
    if (rsvpInputs[i].type != "submit") { // checks if element is a button
      if (rsvpInputs[i].value.length < 2) {
         containsErrors = true;
        rsvpInputs[i].classList.add("error"); // adding the error class to the input
      }
      else {
        rsvpInputs[i].classList.remove("error"); // removes the error class from input
      }
      

    }


      
  }
  // TODO: Loop through all inputs


  // TODO: Inside loop, validate the value of each input

  // TODO: If no errors, call addParticipant() and clear fields
  
  if (containsErrors == false) {
    addParticipant();
    for (let i = 0; i < rsvpInputs.length; i++) {
      rsvpInputs[i].value = "";

    }

  }

}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
submitForm.addEventListener("click", validateForm)






/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/


