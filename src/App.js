import React, { useState } from "react";
import "./App.css";

function App() {
  // Predefined employee data
  const employeesData = [
    { name: "Rishitha Alla", department: "Development", salary: 55000 },
    { name: "Hemanth Kumar", department: "Design", salary: 50000 },
    { name: "Priya Sharma", department: "HR", salary: 48000 },
    { name: "Arjun Mehta", department: "Marketing", salary: 52000 },
    { name: "Sita Rao", department: "Finance", salary: 60000 },
  ];

  // State for data and sorting
  const [employees, setEmployees] = useState(employeesData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Sorting function
  const handleSort = (key) => {
    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...employees].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setEmployees(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <div className="App">
      <h1>Employee Data</h1>

      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th onClick={() => handleSort("department")}>
              Department{" "}
              {sortConfig.key === "department"
                ? sortConfig.direction === "asc"
                  ? "▲"
                  : "▼"
                : ""}
            </th>
            <th onClick={() => handleSort("salary")}>
              Salary {sortConfig.key === "salary" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>₹{emp.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
