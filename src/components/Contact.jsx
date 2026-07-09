import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>pearlvachhani@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>📱 Phone</h3>
          <p>+91 9428034646</p>
        </div>

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>Rajkot, Gujarat</p>
        </div>

      </div>
    </section>
  );
}

export default Contact;