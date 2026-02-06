import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #ccc" }}>
      <Link href="/">Home</Link>
      <Link href="/toggle">Toggle</Link>
      <Link href="/tasks">Tasks</Link>
      <Link href="/form">Form</Link>
    </nav>
  );
}
