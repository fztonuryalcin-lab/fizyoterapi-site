import React from 'react';
import { ArrowRight, Activity } from 'lucide-react';
import onurPortrait from '../assets/onur-yalcin-portrait.jpg';

const Hero = () => {
    return (
        <section id="hero" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '80px',
            overflow: 'hidden',
            backgroundColor: 'var(--primary)'
        }}>
            {/* Background Graphic/Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '60%',
                height: '100%',
                background: 'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(10,37,64,0) 100%)',
                zIndex: 1
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>

                    <div className="animate-fade-in-up" style={{
                        maxWidth: '600px',
                        color: 'white'
                    }}>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            borderRadius: '20px',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            color: 'var(--secondary)',
                            marginBottom: '1.5rem'
                        }}>
                            <Activity size={16} />
                            Biyomekanik Analiz, Fonksiyonel Hareket
                        </div>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: 800,
                            lineHeight: 1.1,
                            marginBottom: '1.5rem',
                            color: 'white'
                        }}>
                            Bütüncül Fizyoterapi <span style={{ color: 'var(--secondary)' }}>ve Manuel Terapi.</span>
                        </h1>
                        <p style={{
                            fontSize: '1.125rem',
                            color: 'rgba(255,255,255,0.8)',
                            marginBottom: '2.5rem',
                            lineHeight: 1.8
                        }}>
                            Vücudunuz birbirine bağlı bir zincirdir. Sadece semptomatik ağrıyı değil; o ağrıyı doğuran biyomekanik disfonksiyonları, fasyal kısıtlılıkları ve duyusal sistemini analiz ederek kalıcı çözüme odaklanıyoruz.</p>

                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <a href="tel:+905072949900" className="btn btn-primary" style={{ display: 'inline-flex', gap: '0.5rem' }}>
                                Randevu Al <ArrowRight size={18} />
                            </a>
                            <a href="#services" className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
                                Tedavi Yaklaşımlarımızı İnceleyin
                            </a>
                        </div>
                    </div>

                    <div className="animate-fade-in-up delay-200" style={{ display: 'none' }} id="hero-image-container">
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            aspectRatio: '1/1',
                            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                            background: 'linear-gradient(45deg, var(--secondary), var(--primary-light))',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            animation: 'morphing 10s ease-in-out infinite',
                            padding: '10px'
                        }}>
                            <img 
                                src={onurPortrait} 
                                alt="Fizyoterapist Onur Yalçın"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    borderRadius: 'inherit'
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (min-width: 992px) {
          #hero > div > div { grid-template-columns: 1fr 1fr !important; }
          #hero-image-container { display: block !important; }
        }
        @keyframes morphing {
          0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          50% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; }
          100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
