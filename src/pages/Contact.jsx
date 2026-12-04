import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const update = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="inner-page">
      <section className="page-intro">
        <span className="eyebrow">LET'S TALK</span>
        <h1>
          Have something<br />
          <em>on your mind?</em>
        </h1>
        <p>Questions, ideas and feedback are always welcome.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-aside">
          <span className="contact-orbit">✳</span>
          <h2>Every suggestion<br />helps us improve.</h2>
          <p>Use the form to share your thoughts about WeatherSphere.</p>
          <div className="contact-caption">WEATHERSPHERE · CONTACT</div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={update}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={update}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={update}
            placeholder="Write your message..."
            required
          />

          <button type="submit">
            Send message <span>↗</span>
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your message has been received by this demo form.
            </p>
          )}

          <small className="form-note">
            This is a front-end demo and does not send an email
            or store messages on a server.
          </small>
        </form>
      </section>
    </div>
  );
}