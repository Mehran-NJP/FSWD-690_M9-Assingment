export async function loadEmployees() {
    try {
        const dataURL = new URL("../../data/employees.json", import.meta.url);
        const response = await fetch(dataURL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const employees = await response.json();
        return employees;
    } catch (error) {
        console.error("Unable to load employee data:", error);
        return [];
    }
}