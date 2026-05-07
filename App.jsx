import { useEffect, useState } from "react";

// Child Component
function Child({ name, age }) {
  return (
    <div style={{ background: "#fff", padding: "16px", borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)", marginBottom: "24px",
      fontFamily: "'Segoe UI', sans-serif" }}>
      <h3>Child Component</h3>
      <p>Name: <strong>{name}</strong></p>
      <p>Age: <strong>{age}</strong></p>
    </div>
  );
}

// Parent Component
function Parent() {
  const name = "Aryan Singh Bashera";
  const age = 19;
  return (
    <div>
      <h2 style={{ fontFamily: "'Segoe UI', sans-serif" }}>1. Props</h2>
      <Child name={name} age={age} />
    </div>
  );
}

// Users from API
function UserCard({ user }) {
  return (
    <div style={{ background: "#fff", padding: "16px 20px", borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)", marginBottom: "12px",
      fontFamily: "'Segoe UI', sans-serif" }}>
      <p style={{ margin: 0, fontWeight: "600" }}>{user.username}</p>
      <p style={{ margin: 0, color: "#4f86f7" }}>{user.email}</p>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => { setUsers(data); setLoading(false); });
  }, []);

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px 16px" }}>
      <h1 style={{ fontFamily: "'Segoe UI', sans-serif", textAlign: "center" }}>
        Set - 1 Practical
      </h1>
      <Parent />
      <h2 style={{ fontFamily: "'Segoe UI', sans-serif" }}>2. Users from API</h2>
      {loading ? <p>Loading...</p> : users.map((user) => <UserCard key={user.id} user={user} />)}
    </div>
  );
}