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

const addParticipant = (person) => { // this is the function we'll use to trigger the eventListener
  
    let paragraph = document.createElement("p"); // we'll create a variable to save the paragraph element to
    paragraph.textContent = "🎮 " + person.name + " from " + person.city + " has joined the party."; // using the person object's name and city fields

    // now we'll use a DOM method to find the rsvp-participants div, and add our new p element to it:
    let rsvpParticipants = document.getElementsByClassName("rsvp-participants")[0]; // we need to use .getElementsByClassName followed by an index so that we choose the appropriate element from the class since getElementsByClassName returns an array of elements
    rsvpParticipants.append(paragraph);
}





/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [x] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function

const validateForm = (event) => {

  event.preventDefault(); // prevents page refresh when clicking submit

  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements; // gives us a collection of all the input elements inside the form

  //  Loop through all inputs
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
  
  //  Inside loop, validate the value of each input
  //  If no errors, call addParticipant() and clear fields
  
  if (containsErrors == false) {
    let person = { // creating the person object to store our field values
        name:document.getElementById("name").value,
        email:document.getElementById("email").value,
        city:document.getElementById("city").value,
        handheld:document.getElementById("handheld").value
      }
    addParticipant(person); // then we call addParticipant and use person as an argument
    toggleModal(person); // calls the modal function to display modal
    for (let i = 0; i < rsvpInputs.length; i++) {
      rsvpInputs[i].value = ""; // we're clearing the form after user submission.
    }
  }
}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
submitForm.addEventListener("click", validateForm)


// Create objects for RSVP submission in validateForm and addParticipant








/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/


/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal"); // represents the entire modal including background
    let modalContent = document.getElementById("modal-text"); // contains the next we will show to the user
    
    
    // Update modal display to flex
    modal.style.display = "flex";
    
    // Updates modal text to personalized message
    modalContent.innerHTML = "Achievement Unlocked: <br> Network Established 🤝 <br> <br> Thanks " + person.name + "! ✅ <br> <br> You've successfully RSVPed to the Handheld LAN Party Game Night!"
    // ^^ Using innerHTML rather than textContent to properly render HTML elements inside string

    let interVal;
    if (!isMotionReduced) {
      interVal = setInterval(animateImage, 500); // calling animateImage every half second. we save it to a variable because we don't want the interval to run forever. so we'll need the value of setInterval to add it to clearInterval
    }
    // Set modal timeout to 5 seconds
    setTimeout(() => {
      modal.style.display = "none"; // we set the modal display to none
      clearInterval(interVal); // clears the interval using the value of interVal we saved below
    }, 9000);

    // The setTimeout function takes in a function to execute and a number of milliseconds to wait before executing that function.
    // In our case, we opted to use a nameless anonymous function to hide the modal rather than creating a new one.
    // We only need to use the function once, which is why we went with an anonymous function. 
    

    
}

// TODO: animation variables and animateImage() function
let rotateFactor = 0;

let modalImage = document.getElementById("modal-img");

const animateImage = () => {
  if (rotateFactor === 0) {
    rotateFactor = -10;
    // we'll apply the rotateFactor value to the image:
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
    // rotate(...) is a CSS transform function -- well it looks like a function but it's actually just a string value that the browser interprets -- that tells the browser to rotate the element
    // ${rotateFactor} is our variable, which will be either 0 or -10. The $() is JS's way of inserting a variable's value into a template literal string.
    // deg stands for degrees, which is the unit of rotation in CSS

  }
  else {
    rotateFactor = 0;
    // we'll apply the rotateFactor value to the image
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
  }
}





// Modal Close Button:
let modalButton = document.getElementById("modal-button");

let toggleCloseModalButton = () => {
  let modal = document.getElementById("success-modal");
  modal.style.display = "none";
}
modalButton.addEventListener("click", toggleCloseModalButton);



// Reduce Motion Button:
let reduceMotionButton = document.getElementById("reduce-motion-button");

let isMotionReduced = false; // use as a flag to check if motion is enabled or not

let toggleReduceMotion = () => {
  isMotionReduced = !isMotionReduced;
}

reduceMotionButton.addEventListener("click", toggleReduceMotion);