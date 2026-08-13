import { useState } from "react";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="contact-panel">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2>Got a project or just want to say hi?</h2>
            <p>
              My inbox is always open. Send a message and it lands straight in the API — no
              third-party form service in the middle.
            </p>
            <div className="contact-detail">
              <a href="mailto:hello@arikapoor.dev">hello@arikapoor.dev</a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                github.com/arikapoor
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                linkedin.com/in/arikapoor
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                maxLength={2000}
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            {status === "success" && (
              <p className="form-msg success">Thanks — your message is in! I'll reply soon.</p>
            )}
            {status === "error" && <p className="form-msg error">{errorMsg}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}