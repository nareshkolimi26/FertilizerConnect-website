import React from 'react'
import { Lightbulb, Target, TrendingUp } from 'lucide-react'
import './CTA.css'

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <div className="cta-text">
            <h2>The Vision Behind AgriConnect</h2>
            <p>Bridging the gap between farmers and verified dealers to ensure quality fertilizers, pesticides, and seeds reach every farm in India.</p>
          </div>
          <div className="cta-goals">
            <div className="goal-item">
              <Lightbulb size={24} />
              <span>Eliminate counterfeit products</span>
            </div>
            <div className="goal-item">
              <Target size={24} />
              <span>Connect 10,000+ farmers</span>
            </div>
            <div className="goal-item">
              <TrendingUp size={24} />
              <span>Boost agricultural productivity</span>
            </div>
          </div>
        </div>
        <div className="cta-decoration">
          <div className="decoration-circle c1"></div>
          <div className="decoration-circle c2"></div>
          <div className="decoration-circle c3"></div>
        </div>
      </div>
    </section>
  )
}

export default CTA
