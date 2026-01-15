import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const UserList = ({ users, title }) => {
    return (
      <div className="user-list">
        <h2>{title}</h2>
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> - {user.email}
              <br />
              <small>Phone: {user.phone}</small>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  if (loading) return <div className="loading">Loading API Data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="App">
      <h1>API Integration Assessment</h1>
      <UserList users={users} title="User Data from API" />
      <button onClick={fetchData}>Refresh Data</button>
      <p>Total Users: {users.length}</p>
    </div>
  );
}

export default App;