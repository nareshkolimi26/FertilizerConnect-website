import React from 'react'
import { MapPin, Shield, Leaf, Package, Star, Globe } from 'lucide-react'
import './Features.css'

const Features = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Locality-Based Search',
      description: 'Find dealers and products near you using GPS or pincode. Get results sorted by proximity for quick access to local suppliers.',
      tags: ['GPS', 'Pincode', 'Nearby'],
      color: 'green',
      featured: true
    },
    {
      icon: Shield,
      title: 'Verified Dealers',
      description: 'All dealers are certified and verified with proper documentation. No more worries about counterfeit products.',
      color: 'orange'
    },
    {
      icon: Leaf,
      title: 'Crop Recommendations',
      description: 'Select your crop and get personalized recommendations for fertilizers, pesticides, and seeds based on crop type.',
      color: 'purple'
    },
    {
      icon: Package,
      title: 'Order Tracking',
      description: 'Real-time order status updates from confirmation to delivery. Know exactly when your products will arrive.',
      color: 'cyan'
    },
    {
      icon: Star,
      title: 'Ratings & Reviews',
      description: 'Read authentic reviews from fellow farmers. Rate dealers and products to help the community make informed decisions.',
      color: 'rose'
    },
    {
      icon: Globe,
      title: 'Multi-Language',
      description: 'Use the app in English, Hindi, or Telugu. Designed for farmers across India with regional language support.',
      color: 'indigo'
    }
  ]

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Powerful Features</span>
          <h2 className="section-title">Everything You Need for <span className="highlight">Smart Farming</span></h2>
          <p className="section-description">Comprehensive tools to find fertilizers, pesticides, and seeds - all in one place</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className={`feature-card ${feature.featured ? 'featured' : ''} feature-${feature.color}`}>
              <div className={`feature-icon-wrapper ${feature.color}`}>
                <feature.icon size={24} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              {feature.tags && (
                <div className="feature-tags">
                  {feature.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
