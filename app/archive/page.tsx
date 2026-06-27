import Link from "next/link";

export default function Archive() {
  return (
    <main>
      <Link href="/">← Back</Link>
      <h1>Archive</h1>
      <p>Images go here. Add them to /public/archive/ and list them below.</p>
      {/* Example:
      <img src="/archive/poster-01.jpg" alt="" />
      <img src="/archive/sketch-02.jpg" alt="" />
      */}
    </main>
  );
}
