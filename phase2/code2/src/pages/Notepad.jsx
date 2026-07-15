import React, { useState } from "react";

export function Notepad() {
  // 1. Inputs ke liye state (Jo user type kar raha hai)
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // 2. Sabhi notes (cards) ko ek array list mein store karne ke liye state
  const [notesList, setNotesList] = useState([]);

  // Function 1: Naya note add karne ke liye
  const handleAddNote = (e) => {
    e.preventDefault(); // Page refresh hone se rokne ke liye

    // Validation: Agar koi field khali hai toh note add nahi hoga
    if (!title.trim() || !description.trim()) {
      alert("Bhai, Title aur Description dono likho!");
      return;
    }

    // Ek naya note object banaya jisme ek unique id bhi hai
    const newNote = {
      id: Date.now(),
      title: title,
      description: description,
    };

    // Puraane notes ke sath naye note ko list mein jod diya
    setNotesList([...notesList, newNote]);

    // Note add hone ke baad input fields ko khali (reset) kar diya
    setTitle("");
    setDescription("");
  };

  // Function 2: Kisi note ko delete karne ke liye
  const handleDeleteNote = (idToDelete) => {
    // Filter ka use karke us note ko hata diya jiski id match ho gayi
    const updatedList = notesList.filter((note) => note.id !== idToDelete);
    setNotesList(updatedList);
  };

  return (
    <div style={styles.container}>
      <h2>📝 My React Notepad</h2>

      {/* --- FORM SECTION (INPUTS) --- */}
      <form onSubmit={handleAddNote} style={styles.form}>
        <input
          type="text"
          placeholder="Note ka Title likho..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Note ka Description likho..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />
        <button type="submit" style={styles.addButton}>
          Add Note ➕
        </button>
      </form>

      <hr style={styles.divider} />

      {/* --- CARDS SECTION (DISPLAY) --- */}
      <div style={styles.cardsGrid}>
        {notesList.length === 0 ? (
          <p style={styles.emptyMessage}>
            Abhi tak koi note nahi hai. Ek add karo! 👇
          </p>
        ) : (
          notesList.map((note) => (
            // Har ek note ke liye ek Card ban raha hai
            <div key={note.id} style={styles.card}>
              <h3 style={styles.cardTitle}>{note.title}</h3>
              <p style={styles.cardDesc}>{note.description}</p>
              <button
                onClick={() => handleDeleteNote(note.id)}
                style={styles.deleteButton}
              >
                Delete 🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Styling taaki Cards modern aur clean dikhein
const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "'Poppins', sans-serif, Arial",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "450px",
    margin: "0 auto 20px auto",
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    height: "80px",
    resize: "none",
    outline: "none",
  },
  addButton: {
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  divider: {
    margin: "30px 0",
    border: "0",
    borderTop: "1px solid #ddd",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
    padding: "10px",
  },
  card: {
    backgroundColor: "#fffdf0", // Thoda yellowish notepad feel dene ke liye
    borderLeft: "6px solid #ffc107", // Card ke side mein beautiful yellow line
    borderRadius: "8px",
    padding: "15px",
    textAlign: "left",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "150px",
  },
  cardTitle: {
    margin: "0 0 8px 0",
    fontSize: "18px",
    color: "#333",
    wordBreak: "break-word",
  },
  cardDesc: {
    margin: "0 0 15px 0",
    fontSize: "14px",
    color: "#666",
    flexGrow: 1,
    wordBreak: "break-word",
  },
  deleteButton: {
    alignSelf: "flex-end",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
  },
  emptyMessage: {
    color: "#888",
    gridColumn: "1 / -1", // Poori width par message dikhane ke liye
    fontSize: "16px",
  },
};
