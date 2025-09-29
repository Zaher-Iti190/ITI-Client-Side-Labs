class Node{
    constructor(value){
        this.value = value;
        this.next = null;
        this.el = null;
    }
}
class LinkedList {
    constructor(){
        this.head = null;
        this.tail = null;
    }
    push(value){
    const newNode = new Node(value);
    if (!this.head){
        this.head = this.tail = newNode;
    }
    else{
        this.tail.next = newNode;
        this.tail = newNode;
    }
    return newNode;
    }
    pull(){
        if (!this.head) return null;
        const val = this.head.value;
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        return val;
    }
    reverse(){
        let prev = null, current = this.head;
        this.tail = this.head;
        while (current){
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
    }
    clear() {
        this.head = this.tail = null;
    }
}

const list = new LinkedList();
const nodesWrap = document.getElementById("nodesWrap");
const valueInput = document.getElementById("valueInput");

function render(){
    nodesWrap.innerHTML = "";
    let cur = list.head;
    while (cur){
        if (!cur.el){
            cur.el = document.createElement("div");
            cur.el.className = "node";
            cur.el.textContent = cur.value;
        }
        cur.el.classList.toggle("tail", cur === list.tail);
        nodesWrap.appendChild(cur.el);
        cur = cur.next;
    }
}

document.getElementById("pushBtn").onclick = () => {
    const v = valueInput.value.trim();
    if (!v) return;
    list.push(v);
    render();
    valueInput.value = "";
};

document.getElementById("pullBtn").onclick = () => {
    list.pull();
    render();
};

document.getElementById("traverseBtn").onclick = () => {
    let current = list.head;
    function step() {
    if (!current) return;
    current.el.classList.add("highlight");
    setTimeout(() => {
        current.el.classList.remove("highlight");
        current = current.next;
        step();
    }, 500);
    }
    step();
};

document.getElementById("reverseBtn").onclick = () => {
    list.reverse();
    render();
};

document.getElementById("clearBtn").onclick = () => {
    list.clear();
    render();
};