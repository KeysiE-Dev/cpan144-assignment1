"use client";
import { useState } from "react";

export default function TogglePage() {
  const [show, setShow] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <main>
      <h2>Toggle + Hover</h2>

      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>

      {show && <p style={{ marginTop: 10 }}>This text appears when state is true.</p>}

      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          marginTop: 20,
          width: 260,
          padding: 20,
          border: "2px solid #000",
          background: hover ? "#ddd" : "#fff",
        }}
      >
        {hover ? "Hovered!" : "Hover over me"}
      </div>
    </main>
  );
}
    