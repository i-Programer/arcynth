"use client"; // needed for client-side interactivity

import { useState } from "react";

export default function Page() {
  const [response, setResponse] = useState("");

  const handleClick = async () => {
    try {
      const res = await fetch("http://localhost:5000/testButton");
      const data = await res.json();
      setResponse(JSON.stringify(data));
    } catch (err) {
      console.error(err);
      setResponse("Error connecting to server");
    }
  };

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Test Button</h1>
      <button
        onClick={handleClick}
        style={{ padding: "1rem 2rem", fontSize: "1.2rem" }}
      >
        Click Me
      </button>
      <p>Server response: {response}</p>
    </main>
  );
}
