import React, { useState } from 'react'
import { Check, MapPin, Star, Package, TrendingUp, Users, Settings, BarChart3 } from 'lucide-react'
import './Personas.css'

const Personas = () => {
  const [activeTab, setActiveTab] = useState('farmer')

  const personas = {
    farmer: {
      title: 'For Farmers',
      subtitle: 'Smallholder farmers across rural India',
      icon: '👨‍🌾',
      color: 'green',
      features: [
        { title: 'Quick Local Dealer Search', desc: 'Find verified dealers near you within seconds using GPS or pincode' },
        { title: 'Crop-Based Recommendations', desc: 'Get suggestions for fertilizers, pesticides, and seeds tailored to your crops' },
        { title: 'Secure Payments', desc: 'Pay safely via Razorpay with multiple payment options' },
        { title: 'Order Tracking', desc: 'Track your orders from confirmation to delivery' }
      ],
      mockup: 'farmer'
    },
    dealer: {
      title: 'For Dealers',
      subtitle: 'Certified agricultural input sellers',
      icon: '🏪',
      color: 'blue',
      features: [
        { title: 'Increase Visibility', desc: 'Get discovered by thousands of farmers in your locality' },
        { title: 'Inventory Management', desc: 'Easily manage stock levels and get low-stock alerts' },
        { title: 'Order Management', desc: 'View, accept, and process orders from your dashboard' },
        { title: 'Sales Analytics', desc: 'Track sales performance and customer insights' }
      ],
      mockup: 'dealer'
    },
    admin: {
      title: 'For Administrators',
      subtitle: 'Platform operations managers',
      icon: '👨‍💼',
      color: 'purple',
      features: [
        { title: 'Dealer Verification', desc: 'Review and verify dealer certifications and documents' },
        { title: 'Category Management', desc: 'Add and manage product categories and brands' },
        { title: 'Analytics Dashboard', desc: 'Monitor platform health with comprehensive reports' },
        { title: 'User Management', desc: 'Manage farmers, dealers, and platform content' }
      ],
      mockup: 'admin'
    }
  }

  const active = personas[activeTab]

  return (
    <section className="personas" id="personas">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Three User Roles</span>
          <h2 className="section-title">How Each <span className="highlight">User Role</span> Works</h2>
          <p className="section-description">The platform serves three types of users - farmers, dealers, and administrators</p>
        </div>

        <div className="personas-tabs">
          {Object.entries(personas).map(([key, persona]) => (
            <button
              key={key}
              className={`persona-tab ${activeTab === key ? 'active' : ''} tab-${persona.color}`}
              onClick={() => setActiveTab(key)}
            >
              <span className="tab-icon">{persona.icon}</span>
              <span>{persona.title.replace('For ', '')}</span>
            </button>
          ))}
        </div>

        <div className={`persona-content content-${active.color}`}>
          <div className="persona-info">
            <div className="persona-header">
              <div className={`persona-avatar avatar-${active.color}`}>
                <span className="avatar-icon">{active.icon}</span>
              </div>
              <div>
                <h3 className="persona-name">{active.title}</h3>
                <p className="persona-subtitle">{active.subtitle}</p>
              </div>
            </div>

            <div className="persona-features">
              {active.features.map((feature, index) => (
                <div key={index} className="persona-feature">
                  <div className={`feature-check check-${active.color}`}>
                    <Check size={14} />
                  </div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          <div className="persona-visual">
            {activeTab === 'farmer' && <FarmerMockup />}
            {activeTab === 'dealer' && <DealerMockup />}
            {activeTab === 'admin' && <AdminMockup />}
          </div>
        </div>
      </div>
    </section>
  )
}

const FarmerMockup = () => (
  <div className="app-screenshot farmer-screenshot">
    <div className="screenshot-header green">
      <span className="screenshot-title">Home - Farmer Dashboard</span>
    </div>
    <div className="screenshot-content">
      <div className="mock-welcome">
        <div className="welcome-text">
          <span className="greeting">Good Morning!</span>
          <span className="name">Ramesh Kumar</span>
        </div>
        <div className="weather-widget">
          <span className="temp">28°C</span>
          <span className="condition">Sunny</span>
        </div>
      </div>
      <div className="mock-search">
        <span>🔍 Search products, dealers...</span>
      </div>
      <div className="mock-categories">
        <div className="category-item green"><span>🌿</span><span>Fertilizers</span></div>
        <div className="category-item orange"><span>🛡️</span><span>Pesticides</span></div>
        <div className="category-item purple"><span>🌱</span><span>Seeds</span></div>
        <div className="category-item cyan"><span>🧪</span><span>Others</span></div>
      </div>
      <div className="mock-section-title">Nearby Dealers</div>
      <div className="mock-dealer-list">
        <div className="dealer-item">
          <div className="dealer-avatar green">GA</div>
          <div className="dealer-info">
            <div className="dealer-name">Green Agro Store</div>
            <div className="dealer-distance">1.2 km away • ⭐ 4.8</div>
          </div>
          <div className="verified-badge">✓</div>
        </div>
        <div className="dealer-item">
          <div className="dealer-avatar orange">KF</div>
          <div className="dealer-info">
            <div className="dealer-name">Kavery Fertilizers</div>
            <div className="dealer-distance">2.5 km away • ⭐ 4.9</div>
          </div>
          <div className="verified-badge">✓</div>
        </div>
      </div>
    </div>
  </div>
)

const DealerMockup = () => (
  <div className="app-screenshot dealer-screenshot">
    <div className="screenshot-header blue">
      <span className="screenshot-title">Dealer Dashboard</span>
    </div>
    <div className="screenshot-content">
      <div className="dashboard-stats">
        <div className="stat-card green">
          <div className="stat-value">₹45,200</div>
          <div className="stat-name">Today's Sales</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-value">12</div>
          <div className="stat-name">New Orders</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-value">156</div>
          <div className="stat-name">Products</div>
        </div>
      </div>
      <div className="mock-section-title">Recent Orders</div>
      <div className="order-list">
        <div className="order-item">
          <div className="order-id">#ORD-2024</div>
          <div className="order-details">
            <span className="order-product">Kavery NPK 19:19:19</span>
            <span className="order-qty">Qty: 5 bags</span>
          </div>
          <div className="order-status pending">Pending</div>
        </div>
        <div className="order-item">
          <div className="order-id">#ORD-2023</div>
          <div className="order-details">
            <span className="order-product">Organic Compost</span>
            <span className="order-qty">Qty: 10 bags</span>
          </div>
          <div className="order-status shipped">Shipped</div>
        </div>
      </div>
      <div className="mock-section-title">Low Stock Alerts</div>
      <div className="alert-item">
        <span className="alert-icon">⚠️</span>
        <span>Urea (50kg) - Only 5 left</span>
      </div>
    </div>
  </div>
)

const AdminMockup = () => (
  <div className="app-screenshot admin-screenshot">
    <div className="screenshot-header purple">
      <span className="screenshot-title">Admin Panel</span>
    </div>
    <div className="screenshot-content">
      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-icon">👥</div>
          <div className="admin-stat-info">
            <div className="admin-stat-value">10,234</div>
            <div className="admin-stat-name">Total Farmers</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">🏪</div>
          <div className="admin-stat-info">
            <div className="admin-stat-value">156</div>
            <div className="admin-stat-name">Active Dealers</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">📦</div>
          <div className="admin-stat-info">
            <div className="admin-stat-value">8,456</div>
            <div className="admin-stat-name">Total Orders</div>
          </div>
        </div>
      </div>
      <div className="mock-section-title">Pending Verifications</div>
      <div className="verification-list">
        <div className="verification-item">
          <div className="verification-info">
            <span className="verification-name">Agri Solutions Pvt Ltd</span>
            <span className="verification-type">Business License</span>
          </div>
          <div className="verification-actions">
            <button className="action-btn approve">✓</button>
            <button className="action-btn reject">✕</button>
          </div>
        </div>
        <div className="verification-item">
          <div className="verification-info">
            <span className="verification-name">Krishna Fertilizers</span>
            <span className="verification-type">GST Certificate</span>
          </div>
          <div className="verification-actions">
            <button className="action-btn approve">✓</button>
            <button className="action-btn reject">✕</button>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default Personas
