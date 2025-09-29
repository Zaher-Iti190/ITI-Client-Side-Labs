
// Predefined random data for employees
let data = {
    names: ["Zaher", "Ahemd", "Ali", "Ayman"],
    positions: ["ML Engineer", "Full Stack", "Artist", "Researcher"],
    office: ["Cairo", "Cairo", "Nasr City", "Giza"],
    ages: [24,25,30,29],
    startDates:  ["2023-11-28", "2025-8-35", "2014-6-22","2006-5-25"]

}


function Employee(name, position, office, age, startDate){
    this.name = name,
    this.position = position,
    this.office = office,
    this.age = age,
    this.startDate = startDate
}

let employees = []
// Create a list of (random) employees from predefined data object.
for(let i=0; i<data.names.length; i++){
    employees.push(new Employee(
            data.names[i],
            data.positions[i],
            data.office[i],
            data.ages[i],
            data.startDates[i]
        )        
    )
}

// Get table and body to manipulate its rows later on.
const table = document.getElementById("emps-table");
const tableBody = document.getElementById("emps-table-body");
const attributesNum = Object.keys(employees[0]).length;


// Populate thable with data(from data object for now).
// Meant for updating table data while ordering.
function populateTable(emps){
    while(table.rows.length>1){   
        table.deleteRow(1);
    }
    for (let i=0; i<emps.length; i++){
        let row = table.insertRow(-1);
        for (let j=0; j<attributesNum; j++){
            const cell = row.insertCell(j);
            cell.textContent = emps[i][Object.keys(emps[0])[j]]
        }
    }
}

//  Initially populate table with random data.
populateTable(employees);



// Track each field (column)'s status to toggle order (ascending/descending).
let currentSort = { field: null, ascending: true };
function sortBy(field) {

    if (currentSort.field === field) {
        currentSort.ascending = !currentSort.ascending;
    } else {
        currentSort.field = field;
        currentSort.ascending = true;
    }

    employees.sort((a, b) => {
        let valA = a[field];
        let valB = b[field];
        if (field == "age") {
            return currentSort.ascending ? valA - valB : valB - valA;
        }
        
        valA = valA.toString().toLowerCase();
        valB = valB.toString().toLowerCase();
        if (valA < valB) return currentSort.ascending ? -1 : 1;
        if (valA > valB) return currentSort.ascending ? 1 : -1;
        return 0;
       
    });

    // Update table with newly ordered ones (Not the optimal way since, it repopulates all rows again every order action).
    populateTable(employees);
}