// App.js
import React, { useState } from 'react';
import './App.css';

const employeeData = [
  { name: 'Alice', department: 'HR', salary: 50000 },
  { name: 'Bob', department: 'Engineering', salary: 70000 },
  { name: 'Charlie', department: 'Sales', salary: 55000 },
  { name: 'Dave', department: 'Engineering', salary: 65000 }
];

function App() {
  const [data, setData] = useState(employeeData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    let direction = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setSortConfig({ key, direction });
    setData(sortedData);
  };

  return (
    <div>
      <h2>Employee Table</h2>
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort('name')}>Name</th>
            <th onClick={() => handleSort('department')}>Department</th>
            <th onClick={() => handleSort('salary')}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.name}</td>
              <td>{row.department}</td>
              <td>{row.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;