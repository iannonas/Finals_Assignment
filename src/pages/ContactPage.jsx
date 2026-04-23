import ContactDetails from '../components/contact/ContactDetails'
import ContactForm from '../components/contact/ContactForm'
import ContactIntro from '../components/contact/ContactIntro'

function ContactPage() {
  return (
    <>
      <ContactIntro />
      <div className="contact-grid">
        <ContactForm />
        <ContactDetails />
      </div>
    </>
  )
}

export default ContactPage
