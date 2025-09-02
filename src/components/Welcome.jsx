import React, { useState, useEffect } from "react";

const Welcome = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null); // for update form
  const [updatedName, setUpdatedName] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8080/api/auth/all", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleDelete = async (id) => {
  const role = await localStorage.getItem("role"); 
  const token = await localStorage.getItem("token");

  try {
    const response = await fetch(`http://localhost:8080/api/auth/delete/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.text();  

    if (response.ok) {
      alert(data);
      setUsers(users.filter((user) => user.id !== id));  
    } else {
      alert(data);
    }
  } catch (err) {
    console.error("Delete error:", err);
    alert("Something went wrong while deleting the user.");
  }
};


  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:8080/api/auth/update/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: updatedName }),
      });
      setEditingUser(null); // close form
      fetchUsers(); // refresh list
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  const Styles = {
    container: { padding: 20 },
    userRow: {
      display: "flex",
      justifyContent: "space-between",
      borderBottom: "1px solid gray",
      padding: "8px 0",
    },
    button: { marginLeft: 10, cursor: "pointer", color: "blue" },
    form: { marginTop: 20, display: "flex", gap: 10, alignItems: "center" },
  };

  return (
    <div style={Styles.container}>
       <h2>User List</h2>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <div key={user.id} style={Styles.userRow}>
            <span>{user.name}</span>
            <div>
              <span
                style={Styles.button}
                onClick={() => handleEditClick(user)}
              >
                Update
              </span>
              <span
                style={Styles.button}
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </span>
            </div>
          </div>
        ))
      )}

      {/* Update form */}
      {editingUser && (
        <form style={Styles.form} onSubmit={handleUpdate}>
          <input
            type="text"
            value={updatedName}
            onChange={(e) => setUpdatedName(e.target.value)}
            placeholder="Update name"
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditingUser(null)}>
            Cancel
          </button>
        </form>
      )}
    </div>
  );
};

export default Welcome;
