import React, { useState } from 'react';
import { ArrowRight, Shield, Server, Database, Mail, Check, Menu, X } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="dark-header">
        <div className="logo-container">
          <div className="dark-logo">Simpletechnology.net</div>
        </div>
        
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>

          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`dark-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#services" onClick={() => scrollToSection('services')} className="dark-nav-link">Services</a>
          <a href="#how-it-works" onClick={() => scrollToSection('how-it-works')} className="dark-nav-link">How It Works</a>
          <a href="#demo" onClick={() => scrollToSection('demo')} className="dark-nav-link">Demo</a>
          <a href="#pricing" onClick={() => scrollToSection('pricing')} className="dark-nav-link">Pricing</a>
          <button className="btn-primary" onClick={() => scrollToSection('contact')}>
            Get Started <ArrowRight size={20} />
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="display-huge">IT Services Made Simple</h1>
            <p className="body-large hero-description">
              Professional IT management, firewall protection, server maintenance, and email solutions for growing businesses.
            </p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => scrollToSection('contact')}>
                Start Free Consultation <ArrowRight size={20} />
              </button>
              <button className="btn-secondary" onClick={() => scrollToSection('demo')}>
                View Demo
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Uptime</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
              <div className="stat-item">
                <div className="stat-number"></div>
                <div className="stat-label"></div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1691435828932-911a7801adfb"
              alt="IT Infrastructure" />

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="section-header">
          <h2 className="display-large">Complete IT Solutions</h2>
          <p className="body-medium section-subtitle">
            Comprehensive managed IT services to keep your business running smoothly
          </p>
        </div>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <Shield size={40} />
            </div>
            <img
              src="https://images.unsplash.com/photo-1768224656445-33d078c250b7"
              alt="Firewall Security"
              className="service-image" />

            <h3 className="heading-2">Firewall Protection</h3>
            <p className="body-medium">
              Advanced firewall configuration and management to protect your network from cyber threats and unauthorized access.
            </p>
            <ul className="service-features">
              <li><Check size={18} /> Network Security Monitoring</li>
              <li><Check size={18} /> Threat Detection & Prevention</li>
              <li><Check size={18} /> 24/7 Security Updates</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Server size={40} />
            </div>
            <img
              src="https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg"
              alt="Server Management"
              className="service-image" />

            <h3 className="heading-2">Server Management</h3>
            <p className="body-medium">
              Professional server setup, maintenance, and optimization for maximum performance and reliability.
            </p>
            <ul className="service-features">
              <li><Check size={18} /> Server Configuration</li>
              <li><Check size={18} /> Performance Optimization</li>
              <li><Check size={18} /> Proactive Monitoring</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Database size={40} />
            </div>
            <img
              src="https://images.unsplash.com/photo-1667984390553-7f439e6ae401"
              alt="Data Backup"
              className="service-image" />

            <h3 className="heading-2">Data Backup</h3>
            <p className="body-medium">
              Automated backup solutions with secure cloud storage to ensure your data is always protected and recoverable.
            </p>
            <ul className="service-features">
              <li><Check size={18} /> Automated Daily Backups</li>
              <li><Check size={18} /> Cloud & Local Storage</li>
              <li><Check size={18} /> Fast Recovery Options</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Mail size={40} />
            </div>
            <img
              src="https://images.unsplash.com/photo-1560692901-45d529ed05bf"
              alt="Email Setup"
              className="service-image" />

            <h3 className="heading-2">Email Solutions</h3>
            <p className="body-medium">
              Professional email setup and management with spam protection, encryption, and seamless integration.
            </p>
            <ul className="service-features">
              <li><Check size={18} /> Business Email Setup</li>
              <li><Check size={18} /> Spam & Virus Protection</li>
              <li><Check size={18} /> Mobile Integration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="section-header">
          <h2 className="display-large">How It Works</h2>
          <p className="body-medium section-subtitle">
            Simple, streamlined process to get your IT infrastructure up and running
          </p>
        </div>

        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">01</div>
            <h3 className="heading-2">Initial Consultation</h3>
            <p className="body-medium">
              We assess your current IT infrastructure, understand your business needs, and identify areas for improvement.
            </p>
          </div>

          <div className="step-connector"></div>

          <div className="step-item">
            <div className="step-number">02</div>
            <h3 className="heading-2">Custom Solution Design</h3>
            <p className="body-medium">
              Our experts create a tailored IT strategy that aligns with your business goals and budget.
            </p>
          </div>

          <div className="step-connector"></div>

          <div className="step-item">
            <div className="step-number">03</div>
            <h3 className="heading-2">Implementation</h3>
            <p className="body-medium">
              We deploy your IT solutions with minimal disruption, ensuring a smooth transition and setup.
            </p>
          </div>

          <div className="step-connector"></div>

          <div className="step-item">
            <div className="step-number">04</div>
            <h3 className="heading-2">Ongoing Support</h3>
            <p className="body-medium">
              24/7 monitoring, maintenance, and support to keep your systems running at peak performance.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="demo-section">
        <div className="section-header">
          <h2 className="display-large">See It In Action</h2>
          <p className="body-medium section-subtitle">
            Advanced monitoring and management tools at your fingertips
          </p>
        </div>

        <div className="demo-grid">
          <div className="demo-item">
            <img
              src="https://images.unsplash.com/photo-1584291527908-033f4d6542c8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjcmVlbiUyMGRhdGF8ZW58MHx8fHwxNzc0MjI2ODk5fDA&ixlib=rb-4.1.0&q=85"
              alt="Monitoring Dashboard" />

            <div className="demo-caption">
              <h4 className="heading-3">Real-time Monitoring Dashboard</h4>
              <p className="body-small">Track system performance and security metrics</p>
            </div>
          </div>

          <div className="demo-item">
            <img
              src="https://images.pexels.com/photos/5380618/pexels-photo-5380618.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Security Interface" />

            <div className="demo-caption">
              <h4 className="heading-3">Advanced Security Controls</h4>
              <p className="body-small">Comprehensive firewall and threat protection</p>
            </div>
          </div>

          <div className="demo-item">
            <img
              src="https://images.pexels.com/photos/6804606/pexels-photo-6804606.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Workspace" />

            <div className="demo-caption">
              <h4 className="heading-3">Professional Setup</h4>
              <p className="body-small">Enterprise-grade infrastructure management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="section-header">
          <h2 className="display-large">Transparent Pricing</h2>
          <p className="body-medium section-subtitle">
            Choose the plan that fits your business needs
          </p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="heading-2">Starter</h3>
              <p className="body-small">Perfect for small businesses</p>
            </div>
            <div className="pricing-price">
              <span className="price-amount">$499</span>
              <span className="price-period">/month</span>
            </div>
            <ul className="pricing-features">
              <li><Check size={18} /> Basic Firewall Protection</li>
              <li><Check size={18} /> Server Monitoring</li>
              <li><Check size={18} /> Weekly Backups</li>
              <li><Check size={18} /> 15 Email or Phone Support per incidents</li>
              <li><Check size={18} /> Up to 10 Users</li>
              <li><Check size={18} /> Basic Email Setup</li>
              <li><Check size={18} /> Remote Support</li>
            </ul>
            <button className="btn-secondary pricing-btn">Get Started</button>
          </div>

          <div className="pricing-card featured">
            <div className="featured-badge">Most Popular</div>
            <div className="pricing-header">
              <h3 className="heading-2">Professional</h3>
              <p className="body-small">For growing companies</p>
            </div>
            <div className="pricing-price">
              <span className="price-amount">$899</span>
              <span className="price-period">/month</span>
            </div>
            <ul className="pricing-features">
              <li><Check size={18} /> Advanced Firewall Protection</li>
              <li><Check size={18} /> 9-to-5 Support</li>
              <li><Check size={18} /> Daily Automated Backups</li>
              <li><Check size={18} /> Priority Phone Support</li>
              <li><Check size={18} /> Up to 30 Users</li>
              <li><Check size={18} /> Custom Email Solutions</li>
              <li><Check size={18} /> Remote Support</li>
              <li><Check size={18} /> EDR (Endpoint Detection & Response)*</li>
              <li className="!opacity-[0%]"><Check size={18} /> </li>
              <li><Check size={18} /> Anti-virus Protection</li>
            </ul>
            <button className="btn-primary pricing-btn">Get Started</button>
          </div>

          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="heading-2">Small/Medium Size Business</h3>
              <p className="body-small">For large organizations</p>
            </div>
            <div className="pricing-price">
              <span className="price-amount">Custom</span>
            </div>
            <ul className="pricing-features">
              <li><Check size={18} /> Enterprise Firewall Solutions</li>
              <li><Check size={18} /> Dedicated Server Management</li>
              <li><Check size={18} /> Real-time Backup & Recovery</li>
              <li><Check size={18} /> 24/7 Dedicated Support</li>
              <li><Check size={18} /> 100 Users to Unlimited*</li>
              <li><Check size={18} /> Custom Integration</li>
              <li><Check size={18} /> On-site Support Available*</li>
              <li><Check size={18} /> Remote Support</li>
              <li><Check size={18} /> EDR (Endpoint Detection & Response)</li>
              <li><Check size={18} /> Cyber Security</li>
              <li><Check size={18} /> Anti-virus Protection</li>
            </ul>
            <button className="btn-secondary pricing-btn">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="cta-section">
        <div className="cta-content">
          <h2 className="display-large">Ready to Simplify Your IT?</h2>
          <p className="body-large">
            Get started with a free consultation and see how we can transform your IT infrastructure.
          </p>
          <button className="btn-primary cta-btn">
            Schedule Free Consultation <ArrowRight size={24} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4 className="heading-3">Simpletechnology.net</h4>
            <p className="body-small">
              Professional IT services and consulting for businesses of all sizes.
            </p>
          </div>
          
          <div className="footer-section">
            <h4 className="heading-3">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Firewall Protection</a></li>
              <li><a href="#services">Server Management</a></li>
              <li><a href="#services">Data Backup</a></li>
              <li><a href="#services">Email Solutions</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="heading-3">Company</h4>
            <ul className="footer-links">
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#demo">Demo</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="heading-3">Contact</h4>
            <p className="body-small">support@simpletechnology.net</p>
            <p className="body-small">1-800-SIMPLE-IT</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="body-small">© 2024 Simpletechnology.net. All rights reserved.</p>
        </div>
      </footer>
    </div>);

};

export default LandingPage;