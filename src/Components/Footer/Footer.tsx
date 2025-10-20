
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="footer-container container ">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/Task-4-Adv/assets/logo.png" alt="any" />
          </div>
          <p className="footer-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus
            felis vitae sit est quisque.
          </p>
        </div>

        <div className="footer-links-group">
          <h3>Service</h3>
          <ul>
            <li><a href="#payment-tax">Payment & Tax</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#view-booking">View Booking</a></li>
            <li><a href="#support">Support</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h3>About</h3>
          <ul>
            <li><a href="#about-us">About us</a></li>
            <li><a href="#news">News</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#new-property">New Property</a></li>
          </ul>
        </div>

        <div className="footer-location">
          <h3>Our Location</h3>
          <p>2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon twitter">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon linkedin">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">Copyright 2024 flora. All Rights Reserved</p>
        <div className="footer-legal-links">
          <a href="#terms-conditions">Terms & Conditions</a>
          <a href="#privacy-policy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;