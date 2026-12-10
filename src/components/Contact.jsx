
export default function Contact() {
  const styles = {
    section: {
      padding: '80px 20px',
      color: '#f8fafc',
      scrollMarginTop: '80px',
    },
    heading: {
      textAlign: 'center',
      fontSize: '32px',
      marginBottom: '12px',
    },
    subtitle: {
      textAlign: 'center',
      color: '#94a3b8',
      marginBottom: '45px',
    },
    container: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '30px',
      maxWidth: '1050px',
      margin: 'auto',
    },
    card: {
      background: '#1e293b',
      border: '1px solid #334155',
      borderRadius: '12px',
      padding: '30px',
    },
    details: {
      marginTop: '28px',
      lineHeight: '1.8',
      color: '#cbd5e1',
    },
    link: {
      color: '#38bdf8',
      textDecoration: 'none',
    },
    input: {
      display: 'block',
      width: '100%',
      padding: '13px',
      marginTop: '8px',
      marginBottom: '20px',
      boxSizing: 'border-box',
      background: '#0f172a',
      border: '1px solid #475569',
      borderRadius: '6px',
      color: '#ffffff',
      fontSize: '15px',
    },
    button: {
      padding: '13px 25px',
      background: '#38bdf8',
      color: '#0f172a',
      border: 'none',
      borderRadius: '6px',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '15px',
    },
  };

  return (
    <section id="contact" style={styles.section}>

      <h2 style={styles.heading}>Get In Touch</h2>

      <p style={styles.subtitle}>
        Have an opportunity or want to work together?
        Let's connect!
      </p>

      <div style={styles.container}>

        {/* LEFT SIDE - CONTACT DETAILS */}

        <div style={styles.card}>
          <h3>Contact Information</h3>

          <p style={styles.details}>
            I am currently open to entry-level Software
            Engineering and Java Developer opportunities.
            Feel free to contact me.
          </p>

          <div style={styles.details}>
            <strong>✉ Email</strong>
            <br />
            <a
              href="mailto:vinaydamera422@gmail.com"
              style={styles.link}
            >
              vinaydamera422@gmail.com
            </a>
          </div>

          <div style={styles.details}>
            <strong>☎ Phone</strong>
            <br />
            <a
              href="tel:+917981741767"
              style={styles.link}
            >
              +91 7981741767
            </a>
          </div>

          <div style={styles.details}>
            <strong>📍 Location</strong>
            <br />
            Hyderabad, Telangana, India
          </div>

          <div style={styles.details}>
            <strong>GitHub</strong>
            <br />
            <a
              href="https://github.com/Damera-vinay"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              github.com/Damera-vinay
            </a>
          </div>

          <div style={styles.details}>
            <strong>LinkedIn</strong>
            <br />
            <a
              href="https://www.linkedin.com/in/vinaydamera/"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              linkedin.com/in/vinaydamera
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}

        <div style={styles.card}>
          <h3>Send Me a Message</h3>

          <form
            action="mailto:vinaydamera422@gmail.com"
            method="post"
            encType="text/plain"
          >

            <label>Your Name</label>
            <input
              type="text"
              name="Name"
              placeholder="Enter your name"
              required
              style={styles.input}
            />

            <label>Your Email</label>
            <input
              type="email"
              name="Email"
              placeholder="Enter your email"
              required
              style={styles.input}
            />

            <label>Subject</label>
            <input
              type="text"
              name="Subject"
              placeholder="Enter subject"
              required
              style={styles.input}
            />

            <label>Your Message</label>
            <textarea
              name="Message"
              rows="6"
              placeholder="Write your message..."
              required
              style={{
                ...styles.input,
                resize: 'vertical',
              }}
            />

            <button type="submit" style={styles.button}>
              Send Message →
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
