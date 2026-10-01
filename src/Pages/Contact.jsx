import { useState } from "react";
import NavBar from "../components/Navbar";

function Contact() {
  const [message, setMessage] = useState("");

  return (
    <section>
      <NavBar />
      <h2>Contact Me</h2>

      <input
        type="text"
        placeholder="Enter message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <p>Message: {message}</p>
      <p>Characters: {message.length}</p>
    </section>
  );
}

export default Contact;