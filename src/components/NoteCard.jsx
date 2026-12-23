import { useState } from "react";
import { API_URL } from "../config";

function NoteCard({ note, onDelete }) {
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  async function askAI(task) {
    setAiLoading(true);
    setAiError("");
    try {
      const res = await fetch(`${API_URL}/api/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, text: note.text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setAiText(data.answer);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <article className="note-card">
      <span className="badge">{note.subject}</span>
      <h2>{note.title}</h2>
      <p>{note.text}</p>
      <div className="ai-buttons">
        <button onClick={() => askAI("explain")} disabled={aiLoading}>
          {aiLoading ? "Thinking..." : "Explain simply"}
        </button>
        <button onClick={() => askAI("quiz")} disabled={aiLoading}>
          Quiz me
        </button>
        <button onClick={() => onDelete(note.id)}>Delete</button>
      </div>
      {aiError && <p className="error">{aiError}</p>}
      {aiText && <p className="ai-answer">{aiText}</p>}
    </article>
  );
}

export default NoteCard;
