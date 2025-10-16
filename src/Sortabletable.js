import React, { useState } from "react";

function SortableTable() {
  const [employees, setEmployees] = useState([
    { name: "Farmaan", department: "HR", salary: 50000 },
    { name: "Siddu", department: "IT", salary: 70000 },
    { name: "Venky", department: "Finance", salary: 60000 },
  ]);

  const [sort, setSort] = useState({ key: "", asc: true });

  const handleSort = (key) => {
    const asc = sort.key === key ? !sort.asc : true;
    const sorted = [...employees].sort((a, b) =>
      asc ? (a[key] > b[key] ? 1 : -1) : (a[key] < b[key] ? 1 : -1)
    );
    setEmployees(sorted);
    setSort({ key, asc });
  };

  return (
    <div style={{ margin: "30px" }}>
      <h2>Employee Table</h2>
      <table style={{ borderCollapse: "collapse", width: "60%" }}>
        <thead>
          <tr>
            {["name", "department", "salary"].map((col) => (
              <th
                key={col}
                onClick={() => handleSort(col)}
                style={{
                  border: "1px solid black",
                  padding: "8px",
                  cursor: "pointer",
                  background: "#ddd",
                }}
              >
                {col.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, i) => (
            <tr
              key={i}
              style={{
                background: i % 2 === 0 ? "#f9f9f9" : "white",
                border: "1px solid black",
              }}
            >
              <td style={{ border: "1px solid black", padding: "8px" }}>{emp.name}</td>
              <td style={{ border: "1px solid black", padding: "8px" }}>{emp.department}</td>
              <td style={{ border: "1px solid black", padding: "8px" }}>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SortableTable;
