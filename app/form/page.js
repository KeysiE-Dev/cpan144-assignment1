"use client";
import { useState } from "react";

export default function FormPage() {
  const [task, setTask] = useState("");
  const [msg, setMsg] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (task.trim() === "") {
      setMsg("Error: Task cannot be empty.");
      return;
    }

    setMsg(`Success: "${task}" submitted!`);
    setTask("");
  }

  return (
    <main>
      <h2>Form Submission</h2>

      <form onSubmit={handleSubmit}>
        <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Enter a task..." />
        <button type="submit" style={{ marginLeft: 10 }}>
          Submit
        </button>
      </form>

      {/* conditional rendering */}
      {msg && (
        <p style={{ marginTop: 10, color: msg.startsWith("Error") ? "red" : "green" }}>
          {msg}
        </p>
      )}
    </main>
  );
}
