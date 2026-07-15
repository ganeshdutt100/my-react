import React from "react";

function Contact() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Contact Us 📞</h1>
      <p>Aap hume email@example.com par sampark kar sakte hain.</p>
      <form style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Aapka Naam"
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <button
          type="submit"
          style={{ padding: "5px 10px", cursor: "pointer" }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;
