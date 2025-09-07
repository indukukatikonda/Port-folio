export default function Contact() {
  return (
    <div className="reveal">
      <h3 className="section-title">Contact Me</h3>
      <p className="section-subtitle">I usually reply within 24 hours.</p>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-row">
          <input className="input" type="text" name="name" placeholder="Name" required />
        </div>
        <div className="form-row">
          <input className="input" type="email" name="email" placeholder="Email" required />
        </div>
        <div className="form-row">
          <input className="input" type="text" name="subject" placeholder="Subject" />
        </div>
        <div className="form-row">
          <textarea className="input textarea" name="message" rows={5} placeholder="Message" required />
        </div>
        <div className="form-actions">
          <button className="btn primary cta" type="submit">Send Message</button>
        </div>
      </form>
      <div className="muted" style={{marginTop:12}}>
      </div>
    </div>
  )
}


