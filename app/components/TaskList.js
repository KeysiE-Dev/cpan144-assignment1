    export default function TaskList({ tasks, onToggleDone }) {
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id} style={{ marginBottom: 8 }}>
          <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
            {t.text}
          </span>

          <button onClick={() => onToggleDone(t.id)} style={{ marginLeft: 10 }}>
            {t.done ? "Undo" : "Done"}
          </button>
        </li>
      ))}
    </ul>
  );
}
