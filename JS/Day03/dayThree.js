// ---
// BOM (Browser Object Model)

// 1. Open a new window with a specific URL and size, then close it after 3 seconds using JavaScript.
function openCustomWindow(url) {
        var newWindow = window.open(url, '_blank', 'width=600,height=600');
        setTimeout(function() {
        newWindow.close();
        }, 3000);
    }


// 2. Display the browser's user agent string in an alert.
// alert(navigator.userAgent);

// 3. Use `navigator` to detect if the browser is online or offline and log the result.
console.log(navigator.onLine);

// 4. Write code to reload the current page after 5 seconds.
// setTimeout(function(){
//     window.location.reload()
// },5000);

// 5. Get the current page URL, protocol, and hostname using `location` and log them.
var currentUrl = window.location.href;
var currentProtocol = window.location.protocol;
var currentHostname = window.location.hostname;
console.log("URL: "+ currentUrl, "| PROTOCOL: " + currentProtocol, "| HOSTNAME: " + currentHostname);

// 6. Use `history` to go back one page, then forward one page (write the code, don't actually run it).
// window.history.back(1);
// window.history.forward(1);

// 7. Show the screen width and height in a div -change the div content- on the page.
var screenWidth = screen.width;
var screenHeight = screen.height;
var screenInfoDiv = document.getElementById('screenDiv');
if (screenInfoDiv) {
    screenInfoDiv.innerText = `Screen Width: ${screenWidth}  Screen Height: ${screenHeight}`;
}

// 8. Use `setTimeout` to change the content of a hyperlink -a- with a new content after 2 seconds, and provide a button to cancel it.
var hyberLinkTimeId = setTimeout(function(){
    var anchor = document.getElementById('volatileAnchor');
    if (anchor){
        anchor.innerText = "CHANGED!!";
    }
},2000)

function cancelAnchor(){
    clearTimeout(hyberLinkTimeId);
}

// 9. Use `setInterval` to update the time  on the page title every second, and a button to stop it.
var timerTitleId;
function toggleTimer(){
    if (timerTitleId){
        clearInterval(timerTitleId);
        timerTitleId = null;
        document.title = "Timer Stopped";
    }
    else{
        timerTitleId = setInterval(function(){
        var now = new Date();
        var hours = now.getHours(); 
        var minutes = now.getMinutes(); 
        var seconds = now.getSeconds();
        document.title = seconds;
    },1000)
}
}


// 10. Show a confirm dialog asking "Do you want to continue?" and log the user's choice("user said yes", "user said no").
confirm("Do you want to continue?") ? console.log("user said yes"): console.log("user said no");


// ---
// DOM Traversal (Nodes, Elements, Collections)

// 11. Select the first `<ul>` in the document and log its `childNodes` and `children` properties. Explain the difference in a comment.
console.log(document.getElementsByTagName('ul')[0].childNodes); // contains only nodes
console.log(document.getElementsByTagName('ul')[0].children);   // contains elements only

// 12. Write a function that logs the tag names of all direct child elements of `<body>`.
function logAllTags(){
    var bodyChilds = document.body.children;
    for (var i=0; i<bodyChilds.length; i++){
        console.log(bodyChilds[i].constructor.name.slice(4, -7));
    }
}

// 13. Given a parent element, loop through its `childNodes` and log only the nodes that are elements (not text/comments).
var ulChildNodes = document.getElementsByTagName('ul')[0].childNodes;

ulChildNodes.forEach(function(node) {
    if(node.nodeType != 3 && node.nodeType != 8){
        console.log(node);
    }
});

// 14. Use `firstChild` and `firstElementChild` on a container and explain the difference in a comment.
var fChild = document.body.firstChild;               // includes text, comments
var fElementChild = document.body.firstElementChild; // returns the first element div,p, etc excluding text/comments.

// 15. Write code to get all `<li>` elements inside a `<ul>` using `children` and explain the difference.
const ulElements = document.getElementsByTagName('ul')[1];  // Since there is a nested ul
const ulChildElements = ulElements.children;
for (var i = 0; i < ulChildElements.length; i++) {
    if (ulChildElements[i].tagName == "LI")  {console.log(ulChildElements[i].tagName)};
}

// 17. Write a function that logs all sibling elements of a given element (excluding itself).
function allSiblingsById(parentId) {
    var siblings = document.getElementById(parentId).children;
    
    for (var i = 0; i < siblings.length; i++) {
        console.log(siblings[i]);
    }
}
// 18. Use `nextSibling` and `nextElementSibling` to traverse from the first child to the last child of a `<ul>`, logging each node.
function logULChildren() {
    var ul = document.getElementsByTagName('ul')[0];
    var currentNode = ul.firstChild; 

    while (currentNode) {
        console.log(currentNode);
        currentNode = currentNode.nextElementSibling;  
    }
}

logULChildren();

// 19. Count how many element children a given node has (not using `children.length`).
function totalChilds(){
    var ulChilds = document.getElementsByTagName('ul')[1]; // the second ul see below or index.html.
    var currentNode = ulChilds.firstChild; 
    var i = 0;
    while (currentNode) {
        // console.log(currentNode);
        currentNode = currentNode.nextElementSibling;  
        i += 1;
    }
    return i;
}

/* <ul>
      <!-- asdkajkd -->
      -ul1->
      <ul>
        -ul2-> 
        <li>
          -ul2->l1
        </li>
        <li>
          -ul2->l2
        </li>
      </ul>
</ul> */

// 20. Write a function that takes the first form element and logs the names and values of all its input fields using the `elements` collection.
function logFormInputs() {
    var form = document.forms[0];  
    var elements = form.elements;  

    for (var i = 0; i < elements.length; i++) {
        var input = elements[i];
        if (input.name) { 
            console.log("Name: " + input.name + ", Value: " + input.value);
        }
    }
}

// 21. Access all forms in the document using `document.forms` and log their names.
function logFormNames() {
    for (var i = 0; i < document.forms.length; i++) {
        var form = document.forms[i];
        console.log("Form name: " + form.name);
    }
}

// 22. Access all images in the document using `document.images` and log their `src` attributes.
function logImageSources() {
    for (var i = 0; i < document.images.length; i++) {
        var img = document.images[i];
        console.log("Image source: " + img.src);
    }
}

// 23. Write a function that takes a form and disables all its input fields using the `elements` collection.
function disableFormInputs(form) {
    var elements = form.elements;
    for (var i = 0; i < elements.length; i++) {
        var input = elements[i];
        input.disabled = true; 
    }
}


// 24. Use `Array.from` to convert `document.images` to an array and filter images with width > 100px.
function filterLargeImages() {
    var imagesArray = Array.from(document.images);
    var largeImages = imagesArray.filter(function(img) {
        return img.width > 100; 
    });
    console.log(largeImages);
}

// ---
