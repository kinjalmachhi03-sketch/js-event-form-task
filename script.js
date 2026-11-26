// Get HTML Elements

const form = document.getElementById("employeeForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");

const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");
const statistics = document.getElementById("statistics");


// Employee Array

let employees = [];


// Form Submit Event

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Form Values

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let department = departmentInput.value;
    let salary = Number(salaryInput.value);


    // Form Validation

    if (name === "") {
        message.innerText = "Please enter employee name";
        message.style.color = "red";
        return;
    }

    if (email === "") {
        message.innerText = "Please enter email";
        message.style.color = "red";
        return;
    }

    if (department === "") {
        message.innerText = "Please select department";
        message.style.color = "red";
        return;
    }

    if (salaryInput.value === "" || salary <= 0) {
        message.innerText = "Salary must be greater than 0";
        message.style.color = "red";
        return;
    }


    // Create Employee Object

    let employee = {
        name: name,
        email: email,
        department: department,
        salary: salary
    };


    // Store Employee in Array

    employees.push(employee);


    // Success Message

    message.innerText = "Employee Registered Successfully!";
    message.style.color = "green";


    // Display Employees and Statistics

    displayEmployees();
    displayStatistics();


    // Reset Form

    form.reset();

});


// Display Employee List

function displayEmployees() {

    employeeList.innerHTML = "";

    employees.forEach(function(employee, index) {

        employeeList.innerHTML += `
            <div class="employee-card">

                <h3>${employee.name}</h3>

                <p>Email: ${employee.email}</p>

                <p>Department: ${employee.department}</p>

                <p>Salary: ₹${employee.salary}</p>

                <button class="delete-btn"
                onclick="deleteEmployee(${index})">
                    Delete
                </button>

            </div>
        `;

    });

}


// Display Employee Statistics

function displayStatistics() {

    let totalEmployees = employees.length;

    let totalSalary = 0;
    let highestSalary = 0;

    employees.forEach(function(employee) {

        totalSalary += employee.salary;

        if (employee.salary > highestSalary) {
            highestSalary = employee.salary;
        }

    });

    let averageSalary = 0;

    if (totalEmployees > 0) {
        averageSalary = totalSalary / totalEmployees;
    }

    statistics.innerHTML = `
        <div class="employee-card">

            <h3>Total Employees: ${totalEmployees}</h3>

            <h3>Average Salary: ₹${averageSalary.toFixed(2)}</h3>

            <h3>Highest Salary: ₹${highestSalary}</h3>

        </div>
    `;

}


// Delete Employee

function deleteEmployee(index) {

    employees.splice(index, 1);

    displayEmployees();

    displayStatistics();

    message.innerText = "Employee Deleted Successfully!";
    message.style.color = "green";

}