import { Link } from 'react-router-dom'

function HomeCallToAction() {
  return (
    <section className="section">
      <div className="cta-row">
        <div>
          <h3 className="section-title">Let&apos;s Connect</h3>
          <p>Want to collaborate or ask a question? Reach out through my contact page.</p>
        </div>
        <Link to="/contact" className="button-primary">
          Contact Me
        </Link>
      </div>
    </section>
  )
}

export default HomeCallToAction
