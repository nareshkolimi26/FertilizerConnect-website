import React from 'react'
import { Twitter, Facebook, Instagram, Youtube } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">
              <div className="logo-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" fill="url(#footerLogoGrad)"/>
                  <path d="M20 8C20 8 12 14 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 14 20 8 20 8Z" fill="white"/>
                  <path d="M20 12V24M16 20H24" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="40" y2="40">
                      <stop offset="0%" stopColor="#22c55e"/>
                      <stop offset="100%" stopColor="#16a34a"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span>AgriConnect</span>
            </a>
            <p className="footer-description">Connecting Indian farmers with certified dealers for fertilizers, pesticides, and seeds.</p>
            <div className="social-links">
              <a href="#" className="social-link"><Twitter size={20} /></a>
              <a href="#" className="social-link"><Facebook size={20} /></a>
              <a href="#" className="social-link"><Instagram size={20} /></a>
              <a href="#" className="social-link"><Youtube size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>About</h4>
            <ul>
              <li><a href="#personas">Farmer Features</a></li>
              <li><a href="#personas">Dealer Features</a></li>
              <li><a href="#personas">Admin Features</a></li>
              <li><a href="#contact">FAQs</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Dealer Agreement</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 AgriConnect. All rights reserved. Made with ❤️ for Indian Farmers</p>
          <div className="footer-badges">
            <span className="badge">🔒 Secure Payments</span>
            <span className="badge">✓ Verified Dealers</span>
            <span className="badge">🌿 Quality Assured</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
