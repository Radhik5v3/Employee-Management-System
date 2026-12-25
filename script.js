let employees = JSON.parse(localStorage.getItem("employees")) || [];

const form = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");

function displayEmployees() {
    employeeList.innerHTML = "";

    employees.forEach((employee, index) => {
        let row = document.createElement("tr");

        [employee.id, employee.name, employee.position,
         employee.department, employee.salary].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            employees.splice(index, 1);
            saveEmployees();
        };

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        employeeList.appendChild(row);
    });
}

function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
    displayEmployees();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let employee = {
        id: employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1,
        name: document.getElementById("name").value,
        position: document.getElementById("position").value,
        department: document.getElementById("department").value,
        salary: document.getElementById("salary").value
    };

    employees.push(employee);
    saveEmployees();
    form.reset();
});

displayEmployees();
