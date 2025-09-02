import React, { useState, useEffect } from "react";

const Auth = () => {
  const [comp, setComp] = useState("Login");

  return (
    <div>
      {comp === "Login" ? (
        <Login setComp={setComp} />
      ) : (
        <Register setComp={setComp} />
      )}
    </div>
  );
};

const Login = ({ setComp }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Login successful! Welcome ${data.user?.name || ""}`);
        localStorage.setItem("token", data.token);
        setIsLoggedIn(true);

        // Fetch all users after login
        const usersResponse = await fetch("http://localhost:8080/api/auth/all", {
          headers: { Authorization: `Bearer ${data.token}` },
        });
        const usersData = await usersResponse.json();
        setUsers(usersData);
      } else {
        alert(data.message || "Login failed!");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong!");
    }
  };

  const Styles = {
    formcss: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: 10,
      gap: 10,
    },
    inputField: { padding: 10, width: "250px" },
    log: { color: "purple" },
    p: { color: "black" },
    userList: { marginTop: 20, width: "80%" },
    userRow: {
      display: "flex",
      justifyContent: "space-between",
      borderBottom: "1px solid gray",
      padding: "8px 0",
    },
    link: { color: "blue", cursor: "pointer", marginLeft: 5 },
  };

  return (
    <div style={Styles.formcss}>
      {!isLoggedIn && (
        <>
          <h1 style={Styles.log}>Login Page</h1>
          <input
            style={Styles.inputField}
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            style={Styles.inputField}
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleSubmit}>Login Now</button>
          <h3>
            <p style={Styles.p}>Do not have an account?</p>
            <span
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => setComp("Register")}
            >
              Click here to register
            </span>
          </h3>
        </>
      )}

      {isLoggedIn && (
        <>
          <h2>User List</h2>
          <div style={Styles.userList}>
            {users.map((user) => (
              <div key={user.id} style={Styles.userRow}>
                <span>{user.name}</span>
                <div>
                 
                  <a
                    style={Styles.link}
                    href={`/update/${user.id}`}
                    target="_blank"
                   >
                    Update
                  </a>
                  <span
                style={Styles.button}
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
 

const Register = ({ setComp }) => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("AGENT");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, surname, email, password, role }),
      });
      const data = await response.json();
      if (response.ok) {
        alert(`Registration successful! Welcome ${data.user?.name || ""}`);
        localStorage.setItem("token", data.token);
        window.location.reload();
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const Styles = {
    formcss: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: 10,
      gap: 10,
    },
    inputField: { padding: 10, width: "250px" },
    reg: { color: "purple" },
    p: { color: "black" },
  };

  return (
    <div style={Styles.formcss}>
      <h1 style={Styles.reg}>Registration Page</h1>
      <input
        style={Styles.inputField}
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        style={Styles.inputField}
        type="text"
        placeholder="Enter surname"
        value={surname}
        onChange={(e) => setSurname(e.target.value)}
      />
      <input
        style={Styles.inputField}
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        style={Styles.inputField}
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <select
        style={Styles.inputField}
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="AGENT">AGENT</option>
        <option value="ADMIN">ADMIN</option>
      </select>
      <button onClick={handleSubmit}>Register</button>
      <h3>
        <p style={Styles.p}>Already have an account?</p>
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => setComp("Login")}
        >
          {" "}
          Click here to login
        </span>
      </h3>
    </div>
  );
};

export default Auth;
