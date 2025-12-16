import React, { useState } from "react";

function Login() {
  const [userForm, setUserForm] = useState({ userId: "", password: "" });

  const handleChange = (e) => {
    setUserForm({
      ...userForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
      e.preventDefualt();
      
  };
  return (
    <div style={{ width: "100%" }}>
      <h1>Login Form</h1>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          justifyItems: "center",
          margin: "0px 0px auto",
        }}
      >
        <div>
          <label>User Id</label>
          <input
            type="text"
            name="userid"
            onChange={handleChange}
            value={userForm.password}
          />
        </div>
        <div>
          <label>Password</label>

          <input
            type="password"
            name="password"
            onChange={handleChange}
            value={userForm.password}
          />
        </div>
        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;
