function node(){
    this.value = null;
    this.nextNode = null;
    this.prevNode = null
}


function linkedList(){
    this.head = null;
    this.tail = null;
    this.len = 0; 
}


let L1 = new linkedList();


linkedList.prototype.push = function (value){

    let newNode = new node();
    newNode.value = value;

    //  Handle first node
    if (this.head === null){
        newNode.prevNode = this.head;
        this.head = newNode;
        this.tail = newNode;
    }
    
    else{
        this.tail.next = newNode;
        this.tail = newNode;
    }
    this.len ++;
    console.log(`${newNode} - ${value}`)
}

linkedList.prototype.pop = function (){

    // Handle empty list
    if (this.head === null){
        return undefined;
    }

    let currentNode = this.head;
    let prevNode = null;
    while (currentNode.next){
        prevNode = currentNode;
        currentNode = currentNode.next;
    }
    if (prevNode){
        prevNode.next = null;
        this.tail = prevNode;
    } 
    else{
        this.head = null;
        this.tail = null;
    }

    this.len--;
    console.log(currentNode.value);
    return currentNode.value;
}


linkedList.prototype.display = function() {
    let current = this.head;
    let values = [];
    let listContainer = document.getElementById("visual-container");
    listContainer.innerHTML = "";
    while (current) {
        var nodeElement = document.createElement("div");
        nodeElement.className = "node";
        nodeElement.textContent = current.value;
        var arrowElement = document.createElement("span");
        arrowElement.className = "arrow";
        arrowElement.textContent = " -> ";
        listContainer.appendChild(nodeElement);
        if (current.next) {
            listContainer.appendChild(arrowElement);
        }
        values.push(current.value);
        current = current.next;
    }
    console.log(values.join(" "));
    return values;
};




// Push function to handle button click
function push() {
    const inputElement = document.getElementById("inputValue");
    const inputValue = inputElement.value.trim();
    
    if (inputValue === "") {
        alert("Please enter a value!");
        return;
    }
    
    L1.push(inputValue);
    L1.display();
    
}

// Pop function to handle button click
function pop() {
    const poppedValue = L1.pop();
    if (poppedValue === undefined) {
        alert("The list is empty!");
        return
    }
    L1.display();
}



// let L1 = new linkedList();
// L1.push(5);
// L1.push(20);
// L1.push(3);
// L1.push(8);
// L1.pop();    // 8
// L1.pop();   //  3
// L1.pop();  //   20
// console.log(L1.head.value) // 5
// L1.pop();  // 5
