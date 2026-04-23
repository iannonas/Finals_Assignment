function ContactForm() {
  return (
    <section className="section">
      <h3 className="section-title">Send a Message</h3>
      <form className="contact-form">
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Your name" />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="form-row">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="4" placeholder="Write your message..." />
        </div>
        <button type="submit" className="button-primary">
          Submit
        </button>
      </form>
    </section>
  )
}

export default ContactForm
