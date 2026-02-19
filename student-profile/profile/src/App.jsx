import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  const handleSubmit = () => {
    setShowProfile(true);
  };

  return (
    <div className="main-container">
      <div className="card">
        <h1>ABC College of Engineering</h1>
        <h2>Student Profile Form</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={handleSubmit}>Display Profile</button>

        {showProfile && (
          <div className="profile">
            <h2>Student Details</h2>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Course:</strong> {course}</p>
            <p><strong>Year:</strong> {year}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Phone:</strong> {phone}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
