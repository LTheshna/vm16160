import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:3000/api/health")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("API Error"));
  }, []);

  return (
    <div>
      <h1>Full Stack Test</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;