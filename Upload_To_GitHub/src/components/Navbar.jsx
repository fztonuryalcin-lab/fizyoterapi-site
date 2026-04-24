import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 1000,
            transition: 'var(--transition)',
            padding: isScrolled ? '1rem 0' : '1.5rem 0',
            backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
            boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none',
            backdropFilter: isScrolled ? 'blur(10px)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--secondary)' }}>
                    Fizyoterapist Onur Yalçın
                </a>

                {/* Desktop Nav */}
                <div style={{ display: 'none' }} className="nav-desktop">
                    <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center', margin: 0 }}>
                        <li><a href="#hero" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Anasayfa</a></li>
                        <li><a href="#services" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Tedavi Yaklaşımlarımız</a></li>
                        <li><a href="#conditions" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Şikayetler</a></li>
                        <li><a href="#about" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Kimdir?</a></li>
                        <li><a href="#contact" style={{ fontWeight: 500, transition: 'color 0.3s' }}>İletişim</a></li>
                        <li>
                            <a href="tel:+905072949900" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
                                <Phone size={16} />
                                Randevu Al
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Mobile menu toggle */}
                <button className="nav-mobile-toggle" style={{ display: 'block', color: 'var(--primary)' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Required CSS injected */}
            <style>{`
        @media (min-width: 992px) {
          .nav-desktop { display: block !important; }
          .nav-mobile-toggle { display: none !important; }
        }
        .mobile-menu {
          position: fixed;
          top: ${isScrolled ? '70px' : '80px'};
          left: 0;
          width: 100%;
          background: white;
          padding: 2rem;
          box-shadow: var(--shadow-lg);
          transform: translateY(${mobileMenuOpen ? '0' : '-150%'});
          transition: transform 0.3s ease-in-out;
          z-index: 999;
        }
        .mobile-menu ul {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: center;
        }
        .mobile-menu a {
          font-size: 1.2rem;
          font-weight: 500;
          color: var(--primary);
        }
      `}</style>

            {/* Mobile Menu */}
            <div className="mobile-menu">
                <ul>
                    <li><a href="#hero" onClick={() => setMobileMenuOpen(false)}>Anasayfa</a></li>
                    <li><a href="#services" onClick={() => setMobileMenuOpen(false)}>Tedavi Yaklaşımlarımız</a></li>
                    <li><a href="#conditions" onClick={() => setMobileMenuOpen(false)}>Şikayetler</a></li>
                    <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>Kimdir?</a></li>
                    <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>İletişim</a></li>
                    <li>
                        <a href="tel:+905072949900" className="btn btn-primary" style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                            <Phone size={18} />
                            Randevu Al
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
