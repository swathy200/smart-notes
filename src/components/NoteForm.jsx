import { useState } from "react";

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("React");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!title.trim() || !text.trim()) {
      setError("Please fill in the title and the note.");
      return;
    }
    onAdd({ title, subject, text });
    setTitle("");
    setText("");
    setError("");
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />

      <label htmlFor="subject">Subject</label>
      <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
        <option>React</option>
        <option>JavaScript</option>
        <option>DBMS</option>
        <option>Other</option>
      </select>

      <label htmlFor="text">Note</label>
      <textarea id="text" rows={4} value={text} onChange={(e) => setText(e.target.value)} />

      {error && <p className="error">{error}</p>}
      <button type="submit">Add note</button>
    </form>
  );
}

export default NoteForm;
