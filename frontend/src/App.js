// Import React hooks
// useState is used to store and update component data
// useEffect is used to run code when the component loads
import { useEffect, useState } from "react";

// Import axios
// Axios is used to send HTTP requests to the backend API
import axios from "axios";

function App() {

  // State to store the name entered in the input field
  const [name, setName] = useState("");

  // State to store the email entered in the input field
  const [email, setEmail] = useState("");

  // State to store all users fetched from the backend
  const [users, setUsers] = useState([]);

  // State to store the ID of the user being edited
  // If null → create mode
  // If contains an ID → edit/update mode
  const [editingId, setEditingId] = useState(null);


  // ==================== READ OPERATION ====================
  // Fetch all users from the backend
  const fetchUsers = async () => {

    // Send GET request to backend API
    const res = await axios.get("http://localhost:5000/api/users");

    // Store fetched users in state
    setUsers(res.data);
  };

  // useEffect runs once when the component loads
  // Empty dependency array [] ensures it runs only once
  useEffect(() => {
    fetchUsers();
  }, []);


  // ==================== EMAIL VALIDATION ====================
  // Function to check if email is a valid Gmail address
  const isValidGmail = (email) => {

    // Regex explanation:
    // ^            → start of string
    // [a-zA-Z0-9]+ → only letters and numbers before @
    // @gmail\.com  → must end with @gmail.com
    // $            → end of string
    const gmailRegex = /^[a-zA-Z0-9]+@gmail\.com$/;

    // Returns true if email matches the pattern, otherwise false
    return gmailRegex.test(email);
  };


  // ==================== CREATE or UPDATE ====================
  // This function decides whether to add or update a user
  const saveUser = async () => {

    // Check if name or email is empty
    if (!name || !email) {
      alert("Enter name and email");
      return;
    }

    // Email validation check
    if (!isValidGmail(email)) {
      alert("Invalid Email!");
      return;
    }

    // If editingId exists, update the user
    if (editingId) {

      // UPDATE request
      await axios.put(`http://localhost:5000/api/users/${editingId}`, {
        name,
        email,
      });

      // Reset editing mode after update
      setEditingId(null);

    } else {
      // CREATE request
      await axios.post("http://localhost:5000/api/users", {
        name,
        email,
      });
    }

    // Clear input fields after save
    setName("");
    setEmail("");

    // Refresh user list
    fetchUsers();
  };


  // ==================== DELETE OPERATION ====================
  // Delete a user by ID
  const deleteUser = async (id) => {

    // Send DELETE request to backend
    await axios.delete(`http://localhost:5000/api/users/${id}`);

    // Refresh user list after deletion
    fetchUsers();
  };


  // ==================== EDIT OPERATION ====================
  // Load user data into input fields for editing
  const editUser = (user) => {

    // Set existing user data into inputs
    setName(user.name);
    setEmail(user.email);

    // Store user ID to enable update mode
    setEditingId(user._id);
  };


  // ==================== UI (JSX) ====================
  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>

      {/* App heading */}
      <h2>User Management (CRUD)</h2>

      {/* Name input field */}
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      {/* Email input field */}
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      {/* Button text changes based on create or update mode */}
      <button onClick={saveUser}>
        {editingId ? "Update User" : "Add User"}
      </button>

      {/* Users list heading */}
      <h3>Users List</h3>

      {/* List of users */}
      <ul style={{ padding: 0 }}>
        {users.map((u) => (
          <li
            key={u._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              listStyle: "none",
              padding: "8px",
              borderBottom: "1px solid #ccc",
            }}
          >
            {/* Display user details */}
            <span>
              {u.name} - {u.email}
            </span>

            {/* Edit and Delete buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => editUser(u)}>Edit</button>
              <button onClick={() => deleteUser(u._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Export App component
export default App;
