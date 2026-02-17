import React from 'react'
import { UserPlus, Search, ShoppingCart, Truck } from 'lucide-react'
import './HowItWorks.css'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: UserPlus,
      title: 'Register & Set Location',
      description: 'Sign up with your phone number, set your locality and select your primary crops for personalized recommendations.',
      color: 'green'
    },
    {
      number: '02',
      icon: Search,
      title: 'Search & Discover',
      description: 'Browse fertilizers, pesticides, and seeds by category. Filter by brand and find certified dealers near your location.',
      color: 'orange'
    },
    {
      number: '03',
      icon: ShoppingCart,
      title: 'Add to Cart & Order',
      description: 'Select products, choose your preferred dealer, add to cart, and complete payment securely via Razorpay.',
      color: 'purple'
    },
    {
      number: '04',
      icon: Truck,
      title: 'Track & Receive',
      description: 'Track your order in real-time and receive quality agri-inputs delivered right to your farm or pickup from dealer.',
      color: 'cyan'
    }
  ]

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Simple Process</span>
          <h2 className="section-title">How <span className="highlight">AgriConnect</span> Works</h2>
          <p className="section-description">Get quality fertilizers, pesticides, and seeds delivered to your farm in just a few simple steps</p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className={`step-card step-${step.color}`}>
                <div className="step-number">{step.number}</div>
                <div className={`step-icon-wrapper ${step.color}`}>
                  <step.icon size={28} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={`step-connector connector-${step.color}`}>
                  <svg width="60" height="20" viewBox="0 0 60 20">
                    <path d="M0 10 H50 M45 5 L55 10 L45 15" strokeWidth="2" fill="none" strokeDasharray="4,4"/>
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
