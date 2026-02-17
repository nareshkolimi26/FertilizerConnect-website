import React from 'react'
import './Brands.css'

const Brands = () => {
  const brands = [
    { name: 'KAVERY', color: '#16a34a' },
    { name: 'COROMANDEL', color: '#1d4ed8' },
    { name: 'IFFCO', color: '#dc2626' },
    { name: 'ZUARI', color: '#7c3aed' },
    { name: 'TATA RALLIS', color: '#0891b2' },
    { name: 'UPL', color: '#ea580c' },
  ]

  return (
    <section className="brands-section">
      <div className="container">
        <p className="brands-title">Trusted Brands Available on Our Platform</p>
        <div className="brands-grid">
          {brands.map((brand, index) => (
            <div key={index} className="brand-item">
              <div className="brand-logo" style={{ color: brand.color }}>
                {brand.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Brands
