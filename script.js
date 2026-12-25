import { supabase } from './supabase.js';

let employees = [];
let editId = null;

const form = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const search = document.getElementById("search");
const logoutBtn = document.getElementById("logoutBtn");

// Check Admin Login
async function checkLogin() {

    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
        window.location.replace("login.html");
        return false;
    }

    return true;
}

// Logout Functionality
logoutBtn.addEventListener("click", async function() {

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert("Logout failed: " + error.message);
        return;
    }

    alert("Logged out successfully!");

    window.location.href = "login.html";

});
// Load Employees from Supabase
async function loadEmployees() {

    const { data, error } = await supabase
        .from("employees")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        alert("Error loading employees: " + error.message);
        return;
    }

    employees = data;
    displayEmployees();
}

// Add or Update Employee
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const position = document.getElementById("position").value;
    const department = document.getElementById("department").value;
    const salary = Number(document.getElementById("salary").value);

    let error;

    if (editId !== null) {

        const result = await supabase
            .from("employees")
            .update({
                name,
                position,
                department,
                salary
            })
            .eq("id", editId);

        error = result.error;

    } else {

        const result = await supabase
            .from("employees")
            .insert([{
                name,
                position,
                department,
                salary
            }]);

        error = result.error;
    }

    if (error) {
        alert("Error: " + error.message);
        return;
    }

    alert(editId !== null
        ? "Employee updated successfully!"
        : "Employee added successfully!");

    editId = null;
    form.reset();

    await loadEmployees();
});

// Display Employees
function displayEmployees() {

    employeeList.innerHTML = "";

    let searchValue = search.value.toLowerCase();

    let filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchValue)
    );

    filteredEmployees.forEach(emp => {

        let row = document.createElement("tr");

        let values = [
            emp.id,
            emp.name,
            emp.position,
            emp.department,
            "₹" + Number(emp.salary).toLocaleString("en-IN")
        ];

        values.forEach(value => {

            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        let actionCell = document.createElement("td");

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editEmployee(emp.id);
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.marginLeft = "8px";
        deleteButton.style.background = "#dc3545";

        deleteButton.addEventListener("click", () => {
            deleteEmployee(emp.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        employeeList.appendChild(row);

    });

    updateDashboard();
}

// Edit Employee
function editEmployee(id) {

    let employee = employees.find(emp => emp.id === id);

    document.getElementById("name").value = employee.name;
    document.getElementById("position").value = employee.position;
    document.getElementById("department").value = employee.department;
    document.getElementById("salary").value = employee.salary;

    editId = id;

    document.getElementById("addEmployee").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete Employee
async function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        const { error } = await supabase
            .from("employees")
            .delete()
            .eq("id", id);

        if (error) {
            alert("Delete failed: " + error.message);
            return;
        }

        alert("Employee deleted successfully!");

        await loadEmployees();
    }
}

// Search Employee
search.addEventListener("input", displayEmployees);

// Update Dashboard
function updateDashboard() {

    document.getElementById("totalEmployees").textContent =
        employees.length;

    let departments = new Set(
        employees.map(emp => emp.department.toLowerCase())
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;

    let totalSalary = employees.reduce(
        (total, emp) => total + Number(emp.salary), 0
    );

    document.getElementById("totalSalary").textContent =
        "₹" + totalSalary.toLocaleString("en-IN");
}

// Start Application
async function startApplication() {

    const loggedIn = await checkLogin();

    if (loggedIn) {
        await loadEmployees();
    }
}

startApplication();