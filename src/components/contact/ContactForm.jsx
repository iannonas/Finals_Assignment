import { useState } from 'react'

function ContactForm() {
  const [senderName, setSenderName] = useState('')
  const [message, setMessage] = useState('')
  const [submittedEntry, setSubmittedEntry] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedSender = senderName.trim()
    const trimmedMessage = message.trim()
    if (!trimmedSender || !trimmedMessage) return

    setSubmittedEntry({
      sender: trimmedSender,
      message: trimmedMessage,
    })

    setSenderName('')
    setMessage('')
  }

  function handleCloseModal() {
    setSubmittedEntry(null)
  }

  return (
    <>
      <section className="section">
        <h3 className="section-title">Send a Message</h3>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="senderName">Sender Name</label>
            <input
              id="senderName"
              name="senderName"
              type="text"
              placeholder="Your name"
              value={senderName}
              onChange={(event) => setSenderName(event.target.value)}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Write your message..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          </div>
          <button type="submit" className="button-primary">
            Submit
          </button>
        </form>
      </section>

      {submittedEntry && (
        <div
          className="submission-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submission-modal-title"
        >
          <div className="submission-modal">
            <h3 id="submission-modal-title" className="section-title">
              Message Sent Successfully
            </h3>
            <p className="submission-modal-text">
              <strong>Sender:</strong> {submittedEntry.sender}
            </p>
            <p className="submission-modal-text">
              <strong>Message:</strong> {submittedEntry.message}
            </p>
            <button
              type="button"
              className="button-primary"
              onClick={handleCloseModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default ContactForm
