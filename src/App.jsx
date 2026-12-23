import { useState, useEffect } from "react";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import SubjectFilter from "./components/SubjectFilter";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  // Load saved notes once, when the app starts
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [subject, setSubject] = useState("All");

  // Save notes every time they change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNote(note) {
    setNotes([...notes, { ...note, id: crypto.randomUUID() }]);
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  // Calculated during render, not stored in state
  const visibleNotes =
    subject === "All" ? notes : notes.filter((note) => note.subject === subject);

  return (
    <div className="app">
      <Header />
      <NoteForm onAdd={addNote} />
      <SubjectFilter subject={subject} onChange={setSubject} />
      <NoteList notes={visibleNotes} onDelete={deleteNote} />
    </div>
  );
}

export default App;
