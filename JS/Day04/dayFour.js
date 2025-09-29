

// 1. Select the first <div> on the page using getElementsByTagName and log its innerHTML.
var firstDiv = document.getElementsByTagName("div")[0];
if(firstDiv) {console.log(firstDiv.innerHTML);}

// 2. Using getElementById change the text of #my-p to "Hello DOM".
document.getElementById("my-p").innerText = "Hello DOM";

// 3. Use querySelector to select the element with class "target-div" and log its nodeName.
console.log(document.querySelector(".target-div").nodeName);

// 4. Use querySelectorAll to count how many <div> elements exist; log the count.
console.log(document.querySelectorAll("div").length);

// 5. Use getElementsByName on the email input (name="user-email") and set its value to "user@test.com".
document.getElementsByName("user-email")[0].value = "user@test.com";

// 6. Check if the text input has a "name" attribute; if not add name="user-name" via setAttribute.
var input = document.querySelector("[type = text]");
if (input){
    input.setAttribute("name", "user-name")
    console.log(input.name)
}

// 7. Append the string " - UPDATED" to the existing innerText of #my-p (keep original text).
document.getElementById("my-p").innerText += " - UPDATED";

// 8. Create a simple image slider that cycles through an array of image URLs every
var nextBtn = document.createElement("button");
nextBtn.id = "next-btn";
nextBtn.textContent = "Next";
document.body.appendChild(nextBtn);

var prevBtn = document.createElement("button");
prevBtn.id = "prev-btn";
prevBtn.textContent = "Previous";
document.body.appendChild(prevBtn);

var startBtn = document.createElement("button");
startBtn.id = "start-btn";
startBtn.textContent = "Start";
document.body.appendChild(startBtn);

var stopBtn = document.createElement("button");
stopBtn.id = "stop-btn";
stopBtn.textContent = "Stop";
document.body.appendChild(stopBtn);

var images = [
    "./assets/1.jpg",
    "./assets/2.jpg",
    "./assets/3.jpg",
    "./assets/4.jpg"
];
var currentIndex = 0;
imgElement = document.createElement("img");
imgElement.id = "slider-image";
document.body.appendChild(imgElement);

var sliderInterval = null;

function showImage(index) {
    if (imgElement) {
        imgElement.src = images[index];
    }   
}
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}
function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}
function startSlider() {
    if (!sliderInterval) {
        sliderInterval = setInterval(nextImage, 2000);
    }
}
function stopSlider() {
    clearInterval(sliderInterval);
    sliderInterval = null;
}

showImage(currentIndex);    

document.getElementById("next-btn").onclick = nextImage;
document.getElementById("prev-btn").onclick = prevImage;
document.getElementById("start-btn").onclick = startSlider;
document.getElementById("stop-btn").onclick = stopSlider;
startSlider();


// 9. Set the placeholder of the text input to "Type your full name" using setAttribute.
document.querySelector("[type = text]").placeholder = "Type your full name"

// 10. Log whether the email input has attribute "required"; if missing add it.
var hasAttr = document.querySelectorAll("[type = email]")[0].hasAttribute("required");
console.log(hasAttr);
if (!hasAttr){
    document.querySelectorAll("[type = email]")[0].required = true;
}

// 11. Write function getSelectedValue(selectId) returning the current selected option value.
function getSelectedValue(selectId){
    var opts = document.getElementById("my-select").options;
    var selectedOpt = opts.selectedIndex;
    console.log("Selected Options: " + opts[selectedOpt].value);
}
// Selected Options: uk

// 12. Loop through all options of the select and log each option's text and value.
function logAllOpts(selectId){
    var opts = document.getElementById("my-select").options;
    for (var i=0; i<opts.length; i++){
        console.log("Text: " + opts[i].innerText," | Value: " + opts[i].value);
    }
}
// Text: United States  | Value: us
// VM1854:3 Text: Egypt  | Value: EG
// VM1854:3 Text: United Kingdom  | Value: uk

// 13. Programmatically select the option with value "EG".
function getOpt(optValue="EG"){
    var opts = document.getElementById("my-select").options;
    for (var i=0; i<opts.length; i++){
        if (opts[i].value == optValue){
            console.log("Text: " + opts[i].innerText," | Value: " + opts[i].value);
        }
    }
}
// getOpt()
// Text: Egypt  | Value: EG

// getOpt("uk")
// Text: United Kingdom  | Value: uk

// 14. Create function selectByText(selectId, text) that selects the first option whose text matches exactly.
function selectByText(selectId="my-select", text){
    var opts = document.getElementById(selectId).options;
    for (var i=0; i<opts.length; i++){
        if (opts[i].innerText == text){
            opts[i].selected = true;
            console.log("ID: "+selectId,  "Text: " + opts[i].innerText," | Value: " + opts[i].value);
        }
    }
}
// selectByText("my-select", "United States")
// ID: my-select Text: United States  | Value: us

// selectByText("my-select", "Egypt")
// ID: my-select Text: Egypt  | Value: EG

// 15. Replace innerHTML of #div-2 with a <p><b>Bold Text</b></p> (ensure bold renders, not printed literally).
document.getElementById("div-2").innerHTML = "<p><b>Bold Text</b></p>";

// 16. Add classes class-a and class-b to #div-2 then remove class-b (using classList).
document.getElementById("div-2").classList.add("class-a");
document.getElementById("div-2").classList.add("class-b");
document.getElementById("div-2").classList.remove("class-b");

// 17. Toggle class "hidden" on #div-2 twice; comment final visibility.
document.getElementById("div-2").classList.toggle("hidden");
document.getElementById("div-2").classList.toggle("hidden");
// Final Visibility: visible and yellow-colored

// 18. Create function insertAfter(refNode, newNode) that inserts newNode immediately after refNode.
function insertAfter(refNode, newNode){
    refNode.insertAdjacentElement("afterend", newNode);
}

// var newDiv = document.createElement('div');
// newDiv.textContent = 'A new div';

// var referenceNode = document.getElementById('my-div');
// insertAfter(referenceNode, newDiv);

// 19. Create a new <div> saying "Dynamic Box" with yellow background and append inside #div-2.
var newDiv = document.createElement('div');
newDiv.textContent = "Dynamic Box";
newDiv.style.backgroundColor = "yellow";
var targetDiv = document.getElementById("div-2");
targetDiv.appendChild(newDiv);

// 20. Insert a new <p> BEFORE the first child of #div-2 (insertBefore).
var targetDiv = document.getElementById("div-2");
var newP = document.createElement('p');
newP.textContent = "New Para";
targetDiv.insertBefore(newP,targetDiv.firstChild);

// 21. Insert a <span> with text "AFTER END" right after #div-2 using insertAdjacentHTML.
var targetDiv = document.getElementById("div-2");
var newSpan = document.createElement('span');
newSpan.textContent = "New Span";   
targetDiv.insertAdjacentElement("afterend", newSpan);

// 22. Form onsubmit: prevent default and log values of text, email, and select inputs.

// action attribute for the form should be disabled first! to be shown in console

document.forms[0].onsubmit = setDef;

function setDef(){
  var textNodeList = document.querySelectorAll("[type = text]");
  var emailNodeList = document.querySelectorAll("[type = email]");
  var countrySelectNodeList = document.querySelectorAll("[name = user-country]");
  var countryOpts = countrySelectNodeList[0].options;
  for (var i=0; i<textNodeList.length; i++){
    console.log(textNodeList[i].value)
  }
  for (var i=0; i<emailNodeList.length; i++){
    console.log(emailNodeList[i].value)
  }
  for (var i=0; i<countryOpts.length; i++){
    console.log(countryOpts[i].value)
  }

}
// sfdsf
// test@mail.com
// us
// EG
// uk

// 23. Add input event on the text input that logs its length whenever it changes.

// 24. Write validateEmailSimple(value) returning true if value contains both '@' and '.'; add 2 passing / 2 failing examples (comments).

function validateEmailSimple(value) {
    return true? (value.indexOf("@") > 0 && value.indexOf(".") > 0): null;
}

// validateEmailSimple("testmail@mail.com")
// true              -> contains both @ and .
// validateEmailSimple("testmail@.com")
// true              -> contains both @ and .

// validateEmailSimple("testmailmail.com")
// false             -> does not contain both @ and .
// validateEmailSimple("testmail@mailcom")
// false              > does not contain both @ and .

// 25. Create an element, append it to #div-2, then remove it using parent.removeChild(child).
var newEle = document.createElement("div");
newEle.textContent = "New Div Element";
var parent = document.getElementById("div-2"); 
parent.appendChild(newEle);
parent.removeChild(newEle);

// 25. Create an element, append it to <div id="wrapper">
//   <p id="first">First</p>
//   <p id="second">Second</p>
// </div>

var wrapperDiv = document.createElement("div");
wrapperDiv.id =  "wrapper";
var firstP = document.createElement("p");
firstP.id = "first";
firstP.textContent = "First";
var secondP = document.createElement("p");
secondP.id = "second";  
secondP.textContent = "Second";
wrapperDiv.appendChild(firstP);
wrapperDiv.appendChild(secondP);
document.body.appendChild(wrapperDiv);

// append the new creted element between the two paragraphs
var newElement = document.createElement("div"); 
newElement.textContent = "New div element";
wrapperDiv.insertBefore(newElement, secondP);


// 26. Clone #div-2 , set clone id="div-2-clone", and insert it after original using insertAfter.
var originalDiv = document.getElementById("div-2");
var clonedDiv = originalDiv.cloneNode(true);
clonedDiv.id = "div-2-clone";
originalDiv.insertAdjacentElement("afterend", clonedDiv);


// 27. Highlight all text & email inputs (green border) in a function highlightInputs(form) and call it on DOMContentLoaded.
function highlightInputs(form){
    var textInputs = form.querySelectorAll("[type = text]");
    var emailInputs = form.querySelectorAll("[type = email]");
    for (var i=0; i<textInputs.length; i++){
        textInputs[i].style.border = "2px solid green";
    }
    for (var i=0; i<emailInputs.length; i++){
        emailInputs[i].style.border = "2px solid green";
    }
}
document.addEventListener("DOMContentLoaded", function(){
    console.log("DOM loaded");
    var form = document.forms[0];
    highlightInputs(form);
});


// 28. Build function buildCard(title, content) returning <div class="card"> with an <h3> and <p>; append two cards to body.

function buildCard(title, content) {
    var cardDiv = document.createElement("div");
    cardDiv.className = "card";

    var cardTitle = document.createElement("h3");
    cardTitle.innerText = title;
    cardDiv.appendChild(cardTitle);

    var cardContent = document.createElement("p");
    cardContent.innerText = content;
    cardDiv.appendChild(cardContent);

    return cardDiv;
}

var card1 = buildCard("Card Title 1", "This is the content of card 1.");
var card2 = buildCard("Card Title 2", "This is the content of card 2.");
document.body.appendChild(card1);
document.body.appendChild(card2);

// 29. Add delegated click listener on body logging when a .card is clicked.
document.body.addEventListener("click", function(event){
    if (event.target.classList.contains("card")){
        console.log("Card clicked:", event.target);
    }
});

// 30. Reflection (comment): Which two tasks were most challenging and why?
// Q8 and Q29 were the most challenging questions. Q8 was difficult because creating an image slider involves managing multiple states and ensuring smooth transitions.
// Q29 was challenging due to the need for good understanding of events and event propagation in the DOM.


// 31. create and unordered list dynamically with at 10 items, the odd list items should have class "odd" and even items "even", -create the two classes in your CSS file
var ul = document.createElement("ul");
for (var i = 1; i <= 10; i++) {
    var li = document.createElement("li");
    li.textContent = "Item " + i;
    if (i % 2 === 0) {
        li.className = "even";
    } else {
        li.className = "odd";
    }
    ul.appendChild(li);
}
document.body.appendChild(ul);
