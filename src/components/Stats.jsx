import React from 'react'
import './Stats.css'

const Stats = () => {
  const stats = [
    { number: '10,000+', label: 'Farmer Orders', sub: 'Target in 6 months' },
    { number: '100+', label: 'Certified Dealers', sub: 'Across 15+ districts' },
    { number: '50+', label: 'Product Categories', sub: 'From trusted brands' },
    { number: '3', label: 'Tap Ordering', sub: 'Quick & easy process' }
  ]

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="big-stat">
              <div className="big-stat-number">{stat.number}</div>
              <div className="big-stat-label">{stat.label}</div>
              <div className="big-stat-sub">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
