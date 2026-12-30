import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { sendContactEmail } from "../../services/emailService";
import "./contact.css";

export default function ContactForm() {
  const form = useRef();

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  // Form validation errors
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const validate = ({ user_name, user_email, message }) => {
    const newErrors = { name: "", email: "", message: "" };
    let isValid = true;

    // Name validation
    if (!user_name || user_name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
      isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!user_email || !emailRegex.test(user_email)) {
      newErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    // Message validation
    if (!message || message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      user_name: form.current.user_name.value,
      user_email: form.current.user_email.value,
      message: form.current.message.value,
    };

    // Validate form before sending
    if (!validate(formData)) return;

    setIsSending(true);
    const response = await sendContactEmail(form);
    setIsSending(false);

    if (response.success) {
      setIsSent(true);
      setError("");
      setErrors({ name: "", email: "", message: "" });
      form.current.reset();
    } else {
      setIsSent(false);
      setError(
        response.error?.message ||
          "Unable to send your message. Please try again later."
      );
    }
  };

  return (
    <main className="contact-main" id="contact">
      <motion.section
        className="contact-section container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="contact-layout">
          <motion.div
            className="contact-intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-kicker">Private correspondence</span>
            <h1>Let’s begin<br />a dialogue.</h1>
            <p>
              Have a question, project idea, or just want to say hi? I’d love to hear from you!
            </p>

            <div className="contact-details">
              <a href="mailto:Divyansh9030@gmail.com">
                <span>Email</span>
                Divyansh9030@gmail.com
              </a>
              <a
                href="https://github.com/divyansh896"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                github.com/divyansh896
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form
              ref={form}
              onSubmit={handleSubmit}
              className="contact-form"
            >
              <div className="form-heading">
                <span>Send a message</span>
                <p>I usually respond within a few business days.</p>
              </div>

              <div className="contact-field">
                <label htmlFor="user_name">Name</label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  className={`form-control form-control-lg ${
                    errors.name ? "is-invalid" : ""
                  }`}
                  placeholder="Your Name"
                  aria-invalid={Boolean(errors.name)}
                  required
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="contact-field">
                <label htmlFor="user_email">Email</label>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  className={`form-control form-control-lg ${
                    errors.email ? "is-invalid" : ""
                  }`}
                  placeholder="Your Email"
                  aria-invalid={Boolean(errors.email)}
                  required
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="contact-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-control form-control-lg ${
                    errors.message ? "is-invalid" : ""
                  }`}
                  rows="5"
                  placeholder="Your Message"
                  aria-invalid={Boolean(errors.message)}
                  required
                ></textarea>
                {errors.message && (
                  <div className="invalid-feedback">{errors.message}</div>
                )}
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={isSending}
              >
                {isSending ? "Sending..." : "Send Message"}
              </motion.button>

              {isSent && <p className="text-success mt-3">Message sent successfully.</p>}
              {error && <p className="text-danger mt-3">{error}</p>}
            </form>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
