"use client";
import { useState } from "react";
import TaskList from "../components/TaskList";

export default function TasksPage() {
  const [filter, setFilter] = useState("active");
  const [tasks, setTasks] = useState([
    { id: 1, text: "Study React", done: false },
    { id: 2, text: "Finish Lab", done: true },
    { id: 3, text: "Push to GitHub", done: false },
  ]);

  function toggleDone(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  const filtered = tasks.filter((t) => (filter === "active" ? !t.done : t.done));

  return (
    <main>
      <h2>Tasks (Active / Inactive)</h2>

      <button onClick={() => setFilter("active")}>Show Active</button>
      <button onClick={() => setFilter("inactive")} style={{ marginLeft: 10 }}>
        Show Inactive
      </button>

      <p style={{ marginTop: 10 }}>
        Showing: <b>{filter}</b>
      </p>

      {/* conditional rendering */}
      {filtered.length === 0 ? <p>No tasks to show.</p> : <TaskList tasks={filtered} onToggleDone={toggleDone} />}
    </main>
  );
}
