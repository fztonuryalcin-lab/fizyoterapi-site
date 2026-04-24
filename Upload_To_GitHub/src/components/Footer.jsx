import React from 'react';
import { Instagram, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--primary)', color: 'white', paddingTop: '5rem', paddingBottom: '2rem' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '3rem',
                    marginBottom: '4rem'
                }}>
                    {/* Brand & About */}
                    <div>
                        <a href="#" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--secondary)', display: 'inline-block', marginBottom: '1.5rem' }}>
                            Fizyoterapist Onur Yalçın
                        </a>
                        <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '2rem' }}>
                            Vücudunuz birbirine bağlı bir zincirdir. Sadece semptomatik ağrıyı değil; o ağrıyı doğuran biyomekanik disfonksiyonları, fasyal kısıtlılıkları ve duyusal sistemini analiz ederek kalıcı çözüme odaklanıyoruz.</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                transition: 'var(--transition)'
                            }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'var(--primary)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}>
                                <Instagram size={20} />
                            </a>
                            <a href="#" style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                transition: 'var(--transition)'
                            }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'var(--primary)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}>
                                <Youtube size={20} />
                            </a>
                            <a href="#" style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                transition: 'var(--transition)'
                            }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'var(--primary)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}>
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Hızlı Bağlantılar */}
                    <div>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', position: 'relative', display: 'inline-block' }}>
                            Hızlı Bağlantılar
                            <span style={{ position: 'absolute', bottom: '-8px', left: 0, width: '40px', height: '2px', backgroundColor: 'var(--secondary)' }}></span>
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li>
                                <a href="#hero" style={{ color: 'rgba(255,255,255,0.7)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>Anasayfa</a>
                            </li>
                            <li>
                                <a href="#services" style={{ color: 'rgba(255,255,255,0.7)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>Tedavi Yaklaşımlarımız</a>
                            </li>
                            <li>
                                <a href="#about" style={{ color: 'rgba(255,255,255,0.7)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>Kimdir?</a>
                            </li>
                            <li>
                                <a href="#contact" style={{ color: 'rgba(255,255,255,0.7)', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>İletişim</a>
                            </li>
                        </ul>
                    </div>

                    {/* İletişim Bilgileri */}
                    <div>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', position: 'relative', display: 'inline-block' }}>
                            İletişim Bilgileri
                            <span style={{ position: 'absolute', bottom: '-8px', left: 0, width: '40px', height: '2px', backgroundColor: 'var(--secondary)' }}></span>
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
                                <MapPin size={20} color="var(--secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <span>Ege Yıldız Sitesi Kozyatağı, Kadıköy / İstanbul</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
                                <Phone size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
                                <span>+90 507 294 99 00</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
                                <Mail size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
                                <span>fztonuryalcin@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '0.9rem'
                }}>
                    <p>&copy; {new Date().getFullYear()} Fizyoterapist Onur Yalçın. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
