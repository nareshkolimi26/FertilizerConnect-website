import React from 'react'
import { MapPin, Phone, Mail, Globe } from 'lucide-react'
import './Contact.css'

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Contact Us</span>
          <h2 className="section-title">Have <span className="highlight">Questions?</span></h2>
          <p className="section-description">Reach out to learn more about FertilizerConnect</p>
        </div>

        <div className="contact-cards">
          <div className="contact-card">
            <div className="contact-icon">
              <MapPin size={28} />
            </div>
            <h4>Our Office</h4>
            <p>123 Agri Tower, HITEC City<br />Hyderabad, Telangana 500081</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <Phone size={28} />
            </div>
            <h4>Phone</h4>
            <p>+91 40 1234 5678<br />+91 98765 43210</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <Mail size={28} />
            </div>
            <h4>Email</h4>
            <p>info@fertilizerconnect.in<br />business@fertilizerconnect.in</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <Globe size={28} />
            </div>
            <h4>Website</h4>
            <p>www.fertilizerconnect.in</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
