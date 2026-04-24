import React from 'react';
import onurPortrait from '../assets/onur-yalcin-portrait.jpg';

const TreatmentBanner = () => {
    return (
        <section style={{
            position: 'relative',
            padding: '8rem 0',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
        }}>
            {/* Background with Blur */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${onurPortrait})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center 30%', 
                filter: 'blur(5px) brightness(0.5)',
                transform: 'scale(1.1)', // Prevents white edges from blur
                zIndex: 1
            }}></div>

            {/* Content */}
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <h2 className="animate-fade-in-up" style={{ 
                    color: 'white', 
                    fontSize: 'clamp(2rem, 6vw, 3.5rem)', 
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    lineHeight: 1.2,
                    textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                }}>
                    Bütün tedavi sürecinde <br />
                    <span style={{ color: 'var(--secondary)' }}>yanınızdayız.</span>
                </h2>
            </div>
        </section>
    );
};

export default TreatmentBanner;
