import React from "react";
import "./App.css";

function Records({ records }) {
  return (
    <div className="side-panel">
      <h2>Member Records</h2>
      {records.length === 0 ? (
        <p className="no-records">No records yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Sex</th>
              <th>Plan</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, index) => (
              <tr key={index}>
                <td>{rec.insuranceId}</td>
                <td>
                  {rec.lastName}, {rec.firstName} {rec.middleName}
                </td>
                <td>{rec.sex}</td>
                <td>{rec.membership}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Records;
