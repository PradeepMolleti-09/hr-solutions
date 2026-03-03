import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <Link to="/" className="nav-logo">
                            <img src="/Logo.jpeg" alt="HR Talent Solutions" style={{ height: '40px', display: 'block' }} />
                        </Link>
                        <p style={{ marginTop: '20px', opacity: 0.8 }}>
                            Partnering with businesses since 2008 to provide world-class HR and staffing solutions across India.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/clients">Our Clients</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Services</h4>
                        <ul className="footer-links">
                            <li><Link to="/services">Manpower Outsourcing</Link></li>
                            <li><Link to="/services">RPO Services</Link></li>
                            <li><Link to="/services">IT Staffing</Link></li>
                            <li><Link to="/services">Payroll Compliance</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact Info</h4>
                        <ul className="footer-links" style={{ opacity: 0.8 }}>
                            <li>📞 +91 99 08 11 91 91</li>
                            <li>📧 info@hrtalentsolutions.in</li>
                            <li>🌐 www.hrtalentsolutions.in</li>
                            <li>📍 Pan-India Presence</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} HR Talent Solutions Pvt Ltd. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
