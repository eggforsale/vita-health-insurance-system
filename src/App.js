import React, { useState } from "react";
import "./App.css";
import vitaLogo from "./vita-logo.png";

function App() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    insuranceId: "",
    lastName: "",
    firstName: "",
    middleName: "",
    birthdate: "",
    age: "",
    sex: "",
    address: "",
    email: "",
    contact: "",
    membershipPlan: "",
  });
  const [searchId, setSearchId] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const clearForm = () => {
    setForm({
      insuranceId: "",
      lastName: "",
      firstName: "",
      middleName: "",
      birthdate: "",
      age: "",
      sex: "",
      address: "",
      email: "",
      contact: "",
      membershipPlan: "",
    });
  };

  const addRecord = () => {
    if (!form.insuranceId) {
      alert("Insurance ID is required!");
      return;
    }
    const exists = records.some((r) => r.insuranceId === form.insuranceId);
    if (exists) {
      alert("Record with this Insurance ID already exists!");
      return;
    }
    setRecords([...records, form]);
    alert("Record successfully added!");
    clearForm();
  };

  const searchRecord = () => {
    const record = records.find((r) => r.insuranceId === searchId);
    if (record) {
      setForm(record);
    } else {
      alert("Record not found!");
    }
  };

  const updateRecord = () => {
    setRecords(records.map((r) => (r.insuranceId === form.insuranceId ? { ...form } : r)));
    alert("Record successfully updated!");
    clearForm();
  };

  const deleteRecord = () => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter((r) => r.insuranceId !== form.insuranceId));
      alert("Record deleted successfully!");
      clearForm();
    }
  };

  return (
    <div className="container">
      <div className="form-section">
        <h2>
          <img src={vitaLogo} alt="logo" className="logo" />
          VITA Health Insurance Company
        </h2>

        <div className="form-grid">
          {/* Insurance ID - full width (label above input) */}
          <label className="stacked-label full-width">Insurance ID:</label>
          <input className="full-control" name="insuranceId" value={form.insuranceId} onChange={handleChange} />

          {/* Row 1: Last / First / Middle (label cell then input cell, repeated) */}
          <label>Last Name:</label>
          <input name="lastName" value={form.lastName} onChange={handleChange} />

          <label>First Name:</label>
          <input name="firstName" value={form.firstName} onChange={handleChange} />

          <label>Middle Name:</label>
          <input name="middleName" value={form.middleName} onChange={handleChange} />

          {/* Row 2: Birthdate / Age / Sex */}
          <label>Birthdate:</label>
          <input type="date" name="birthdate" value={form.birthdate} onChange={handleChange} />

          <label>Age:</label>
          <input name="age" value={form.age} onChange={handleChange} />

          <label>Sex:</label>
          <select name="sex" value={form.sex} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          {/* Row 3: Address / Email / Contact */}
          <label>Address:</label>
          <input name="address" value={form.address} onChange={handleChange} />

          <label>Email Address:</label>
          <input name="email" value={form.email} onChange={handleChange} />

          <label>Contact No.:</label>
          <input name="contact" value={form.contact} onChange={handleChange} />

          {/* Membership Plan - full width */}
          <label className="stacked-label full-width">Membership Plan:</label>
          <select className="full-control" name="membershipPlan" value={form.membershipPlan} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Basic">Basic</option>
            <option value="Silver">Silver</option>
            <option value="Gold">Gold</option>
            <option value="Platinum">Platinum</option>
          </select>

          {/* Buttons placed under the grid */}
          <div className="button-group">
            <button onClick={addRecord}>Add</button>
            <button onClick={searchRecord}>Search</button>
            <button onClick={updateRecord}>Update</button>
            <button onClick={deleteRecord}>Delete</button>
          </div>
        </div>
      </div>

      <div className="table-section">
        <h3>Member Records</h3>
        <input
          type="text"
          placeholder="Search by Insurance ID..."
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="search-box"
        />
        <table>
          <thead>
            <tr>
              <th>Insurance ID</th>
              <th>Last Name</th>
              <th>First Name</th>
              <th>Middle Name</th>
              <th>Birthdate</th>
              <th>Age</th>
              <th>Sex</th>
              <th>Address</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Plan</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan="11" style={{ textAlign: "center" }}>
                  No records available
                </td>
              </tr>
            ) : (
              records.map((r) => (
                <tr key={r.insuranceId}>
                  <td>{r.insuranceId}</td>
                  <td>{r.lastName}</td>
                  <td>{r.firstName}</td>
                  <td>{r.middleName}</td>
                  <td>{r.birthdate}</td>
                  <td>{r.age}</td>
                  <td>{r.sex}</td>
                  <td>{r.address}</td>
                  <td>{r.email}</td>
                  <td>{r.contact}</td>
                  <td>{r.membershipPlan}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;