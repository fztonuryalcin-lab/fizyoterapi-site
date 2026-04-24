import React from 'react';
import { Users, BookOpen, ThumbsUp } from 'lucide-react';

const Stats = () => {
    const statItems = [
        {
            icon: <Users size={32} color="var(--secondary)" />,
            value: "Analiz",
            label: "Sadece ağrıya değil, kaynağı çözümlüyoruz"
        },
        {
            icon: <BookOpen size={32} color="var(--secondary)" />,
            value: "Hizalama",
            label: "Biyomekanik zinciri yeniden yapılandırıyoruz."
        },
        {
            icon: <ThumbsUp size={32} color="var(--secondary)" />,
            value: "Hareket",
            label: "Duyusal sistemle hareketin beyindeki entegrasyonunu sağlıyoruz"
        }
    ];

    return (
        <section style={{
            padding: '4rem 0',
            backgroundColor: 'var(--surface)',
            position: 'relative',
            marginTop: '-50px',
            zIndex: 10
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gap: '2rem',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    backgroundColor: 'white',
                    borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-lg)',
                    padding: '3rem',
                    transform: 'translateY(-50px)'
                }}>
                    {statItems.map((stat, index) => (
                        <div key={index} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            padding: '1.5rem',
                            borderRight: index !== statItems.length - 1 ? '1px solid var(--border)' : 'none'
                        }} className={`stat-item animate-fade-in-up delay-${(index + 1) * 100}`}>
                            <div style={{
                                width: '70px',
                                height: '70px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem'
                            }}>
                                {stat.icon}
                            </div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                {stat.value}
                            </h3>
                            <p style={{ color: 'var(--text-light)', fontWeight: 500, fontSize: '1.1rem' }}>
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        @media (max-width: 768px) {
          .stat-item { border-right: none !important; border-bottom: 1px solid var(--border); }
          .stat-item:last-child { border-bottom: none; }
        }
      `}</style>
        </section>
    );
};

export default Stats;
