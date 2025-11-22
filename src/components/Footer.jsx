import { ImFacebook2 } from "react-icons/im";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { SiPinterest } from "react-icons/si";

const Footer = ()=> {
  return <footer className="main-footer">
        <div className="footer-wave"></div>
        <div className="container">
            <div className="footer-content">
                <div className="footer-brand">
                    <a href="#" className="logo-footer">YourBrand</a>
                    <p>Redefining style through minimalist design and quality craftsmanship.</p>
                </div>
                <div className="footer-links-group">
                    <h4>Shop</h4>
                    <ul>
                        <li><a href="#">Men's Collection</a></li>
                        <li><a href="#">Women's Collection</a></li>
                        <li><a href="#">Studio Picks</a></li>
                        <li><a href="#">New Arrivals</a></li>
                    </ul>
                </div>
                <div className="footer-links-group">
                    <h4>About</h4>
                    <ul>
                        <li><a href="#">Our Story</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Sustainability</a></li>
                        <li><a href="#">Press</a></li>
                    </ul>
                </div>
                <div className="footer-links-group">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Size Guide</a></li>
                    </ul>
                </div>
                <div className="footer-newsletter">
                    <h4>Stay Connected</h4>
                    <p>Get updates on new products and special offers.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter your email"/>
                        <button type="submit">Subscribe</button>
                    </div>
                    <div className="social-icons">
                        <a href="#" aria-label="Facebook"><ImFacebook2 /></a>
                        <a href="#" aria-label="Instagram"><FaSquareInstagram /></a>
                        <a href="#" aria-label="Twitter"><FaTwitter /></a>
                        <a href="#" aria-label="Pinterest"><SiPinterest /></a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 YourBrand. All rights reserved.</p>
                <div className="payment-methods">
                    <img src="icons/visa.svg" alt="Visa"/>
                    <img src="icons/mastercard.svg" alt="Mastercard"/>
                    <img src="icons/paypal.svg" alt="PayPal"/>
                </div>
            </div>
        </div>
    </footer>
}

export default Footer;