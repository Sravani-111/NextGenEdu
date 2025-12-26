// Import axios library
// Axios is used to make HTTP requests (GET, POST, DELETE, etc.) to the backend
import axios from "axios";

// Import React hooks
// useState is used to store and update data
// useEffect is used to run code when the component loads
import { useEffect, useState } from "react";

// Functional component for User CRUD operations
function UserCRUD() {

  // State to store the name input value
  const [name, setName] = useState("");

  // State to store the email input value
  const [email, setEmail] = useState("");

  // State to store the list of users fetched from backend
  const [users, setUsers] = useState([]);

  // ==================== READ (FETCH USERS) ====================
  // Function to get all users from backend
  const fetchUsers = async () => {

    // Send GET request to backend API
    const res = await axios.get("http://localhost:5000/api/users");

    // Store the fetched users in state
    setUsers(res.data);
  };

  // useEffect runs when the component loads for the first time
  // Empty dependency array [] means it runs only once
  useEffect(() => {
    fetchUsers();
  }, []);

  // ==================== CREATE (ADD USER) ====================
  // Function to add a new user
  const addUser = async () => {

    // Send POST request with name and email to backend
    await axios.post("http://localhost:5000/api/users", { name, email });

    // Refresh the user list after adding a new user
    fetchUsers();
  };

  // ==================== DELETE (REMOVE USER) ====================
  // Function to delete a user by ID
  const deleteUser = async (id) => {

    // Send DELETE request using user ID
    await axios.delete(`http://localhost:5000/api/users/${id}`);

    // Refresh the user list after deletion
    fetchUsers();
  };

  // ==================== UI (JSX) ====================
  return (
    // Main container with inline styling
    <div style={{ padding: "20px" }}>

      {/* App title */}
      <h2>User CRUD App</h2>

      {/* Input field for user name */}
      <input
        placeholder="Name"
        // Update name state when user types
        onChange={(e) => setName(e.target.value)}
      />

      {/* Input field for user email */}
      <input
        placeholder="Email"
        // Update email state when user types
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Button to add a new user */}
      <button onClick={addUser}>Add User</button>

      {/* Display list of users */}
      <ul>
        {users.map((u) => (
          // key is required by React for list items
          <li key={u._id}>
            {/* Display user name and email */}
            {u.name} - {u.email}

            {/* Button to delete the user */}
            <button onClick={() => deleteUser(u._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Export the component so it can be used in other files
export default UserCRUD;
