import { loadEmployees } from "./modules/init.js";

// GET DOM ELEMENTS
const empTable = document.querySelector("#employees");
const empCount = document.querySelector("#empCount");

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
document.addEventListener("DOMContentLoaded", async () => {
    const employees = await loadEmployees();
    buildGrid(employees);
});

// DELETE EMPLOYEE (REMOVE ROW FROM TABLE ONLY)
empTable.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
        if (confirm("Are you sure you want to delete this employee?")) {
            const row = e.target.closest("tr");
            row.remove();
            updateEmployeeCount();
        }
    }
});

// BUILD THE EMPLOYEES GRID
function buildGrid(employees) {
    const oldTbody = empTable.querySelector("tbody");
    if (oldTbody) {
        oldTbody.remove();
    }

    const tbody = document.createElement("tbody");

    for (const employee of employees) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.extension}</td>
            <td><a href="mailto:${employee.email}">${employee.email}</a></td>
            <td>${employee.department}</td>
            <td><button class="btn btn-danger btn-sm delete">X</button></td>
        `;

        tbody.appendChild(tr);
    }

    empTable.appendChild(tbody);
    updateEmployeeCount();
}

// UPDATE EMPLOYEE COUNT
function updateEmployeeCount() {
    const totalEmployees = empTable.querySelectorAll("tbody tr").length;
    empCount.value = `(${totalEmployees})`;
}
