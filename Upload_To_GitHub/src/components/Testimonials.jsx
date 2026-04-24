import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: "Ayşe Y.",
            problem: "Bel Fıtığı & Kronik Ağrı",
            text: "Yıllardır çektiğim bel fıtığı ağrıları yüzünden ameliyatlık olduğumu düşünüyordum. Onur Bey'in bütüncül manuel terapi yaklaşımı ve klinik pilates seansları sayesinde ağrılarımdan tamamen kurtuldum. Hayat kalitem inanılmaz arttı.",
            rating: 5
        },
        {
            name: "Mert K.",
            problem: "Çene Eklemi (TME) Disfonksiyonu",
            text: "Sürekli diş sıkmam ve sabahları uyandığımda geçmeyen baş ağrılarım vardı. Onur Bey, çene eklemi ve omurga bağlantısını kurarak harika bir tedavi süreci yönetti. Artık sabahları ağrısız uyanıyorum.",
            rating: 5
        },
        {
            name: "Zeynep B.",
            problem: "Postür Bozukluğu & Skolyoz",
            text: "Masa başı çalışmaktan duruşum tamamen bozulmuştu ve sırt ağrılarım dayanılmazdı. Fizyoterapist eşliğinde yaptığımız egzersizler ve nörogelişimsel yoga sayesinde hem duruşum düzeldi hem de stres kaynaklı gerginliklerim azaldı.",
            rating: 5
        }
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    // Auto-advance
    useEffect(() => {
        const interval = setInterval(() => {
            nextTestimonial();
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="testimonials" className="section" style={{ backgroundColor: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>
            <div className="container">
                <h2 className="section-title">Danışanlarımız Ne Diyor?</h2>
                <div style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--text-light)' }}>
                    Sağlığına kavuşan danışanlarımızın deneyimleri.
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                    <div style={{
                        backgroundColor: 'var(--background)',
                        padding: '3rem',
                        borderRadius: 'var(--radius)',
                        boxShadow: 'var(--shadow-lg)',
                        textAlign: 'center',
                        position: 'relative'
                    }}>
                        <Quote size={40} color="var(--secondary)" style={{ opacity: 0.2, position: 'absolute', top: '2rem', left: '2rem' }} />
                        
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1.5rem' }}>
                            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                <Star key={i} size={20} fill="#FFD700" color="#FFD700" />
                            ))}
                        </div>
                        
                        <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--primary)', fontStyle: 'italic', marginBottom: '2rem', minHeight: '120px' }}>
                            "{testimonials[currentIndex].text}"
                        </p>
                        
                        <div>
                            <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary)' }}>{testimonials[currentIndex].name}</h4>
                            <p style={{ color: 'var(--secondary)', fontSize: '0.9rem', fontWeight: 600 }}>{testimonials[currentIndex].problem}</p>
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button 
                        onClick={prevTestimonial}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '-20px',
                            transform: 'translateY(-50%)',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: 'white',
                            border: '1px solid var(--border)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow)',
                            color: 'var(--primary)',
                            zIndex: 2
                        }}
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button 
                        onClick={nextTestimonial}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            right: '-20px',
                            transform: 'translateY(-50%)',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: 'white',
                            border: '1px solid var(--border)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow)',
                            color: 'var(--primary)',
                            zIndex: 2
                        }}
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Dots */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                border: 'none',
                                cursor: 'pointer',
                                backgroundColor: index === currentIndex ? 'var(--secondary)' : 'rgba(0, 212, 255, 0.2)',
                                transition: 'var(--transition)'
                            }}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
            <style>{`
                @media (max-width: 768px) {
                    #testimonials button[style*="left: -20px"] { left: 0px !important; }
                    #testimonials button[style*="right: -20px"] { right: 0px !important; }
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
