import React from 'react'
import { MapPin, Search } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🌾</span>
            <span>Empowering Indian Agriculture</span>
          </div>

          <h1 className="hero-title">
            Your One-Stop <span className="highlight">Agri-Input</span>
            <span className="highlight-alt"> Marketplace</span>
          </h1>

          <p className="hero-description">
            Find quality fertilizers, pesticides, and seeds from verified local dealers.
            Everything your farm needs from trusted brands - search by locality, crop type, and category!
          </p>
        </div>

        <div className="hero-visual">
          <div className="phone-mockup">
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="app-header">
                  <div className="app-logo-small">FC</div>
                  <div className="location-badge">
                    <MapPin size={14} />
                    <span>Hyderabad</span>
                  </div>
                </div>

                <div className="search-bar-mock">
                  <Search size={16} />
                  <span>Search products...</span>
                </div>

                <div className="category-chips">
                  <span className="chip active">All</span>
                  <span className="chip">Fertilizers</span>
                  <span className="chip">Pesticides</span>
                  <span className="chip">Seeds</span>
                </div>

                <div className="product-cards-mock">
                  <div className="product-card-mock">
                    <div className="product-img green">
                      <span>🌿</span>
                    </div>
                    <div className="product-info">
                      <div className="product-name">Kavery NPK 19:19:19</div>
                      <div className="product-price">₹1,250</div>
                      <div className="product-dealer">Green Agro Store</div>
                    </div>
                  </div>
                  <div className="product-card-mock">
                    <div className="product-img orange">
                      <span>🛡️</span>
                    </div>
                    <div className="product-info">
                      <div className="product-name">Crop Shield Pesticide</div>
                      <div className="product-price">₹850</div>
                      <div className="product-dealer">AgriCare Dealers</div>
                    </div>
                  </div>
                  <div className="product-card-mock">
                    <div className="product-img purple">
                      <span>🌱</span>
                    </div>
                    <div className="product-info">
                      <div className="product-name">Hybrid Rice Seeds</div>
                      <div className="product-price">₹320</div>
                      <div className="product-dealer">Kavery Seeds</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-cards">
            <div className="floating-card card-1">
              <div className="card-icon verified">✓</div>
              <span>Verified Dealer</span>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon delivery">🚚</div>
              <span>Fast Delivery</span>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon quality">⭐</div>
              <span>Quality Assured</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero
