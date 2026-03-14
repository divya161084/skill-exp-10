import React, { useState } from "react";

function App() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value
    });
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h2>Student Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        onChange={handleChange}
      />

      <br/><br/>

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={handleChange}
      />

      <br/><br/>

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        onChange={handleChange}
      />

      <br/><br/>

      <h3>Student Details</h3>

      <p>Name: {student.name}</p>
      <p>Email: {student.email}</p>
      <p>Course: {student.course}</p>

    </div>
  );
}

export default App;