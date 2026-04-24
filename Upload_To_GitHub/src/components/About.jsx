import React from 'react';
import { Award, GraduationCap, Clock } from 'lucide-react';
import onurPortrait from '../assets/onur-yalcin-portrait.jpg';

const About = () => {
    return (
        <section id="about" className="section" style={{ backgroundColor: 'var(--surface)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>

                    {/* Decorative Image Side */}
                    <div className="animate-fade-in-up" style={{ display: 'none' }} id="about-image-side">
                        <div style={{ position: 'relative' }}>
                            <div style={{
                                position: 'absolute',
                                top: '-20px',
                                left: '-20px',
                                width: '100%',
                                height: '100%',
                                border: '4px solid var(--secondary)',
                                borderRadius: 'var(--radius)',
                                zIndex: 1
                            }}></div>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                paddingBottom: '120%', /* Aspect ratio */
                                backgroundColor: 'var(--primary-light)',
                                borderRadius: 'var(--radius)',
                                zIndex: 2,
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <img 
                                    src={onurPortrait} 
                                    alt="Fizyoterapist Onur Yalçın" 
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0
                                    }} 
                                />
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="animate-fade-in-up delay-100">
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1.5rem' }}>
                           <span style={{ color: 'var(--secondary)' }}>Fizyoterapist Onur Yalçın</span> Kimdir?
                        </h2>

                        <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                            2015 yılında İstanbul Üniversitesi Fizyoterapi ve Rehabilitasyon bölümünden mezun olarak meslek hayatıma başladım. Akademik eğitimimi tamamladıktan sonra, klinik pratiklerimde insan vücudunun sadece bölgeden ibaret olmadığını, her bir eklemin ve dokunun birbiriyle konuşan devasa bir ağın parçası olduğunu gördüm. </p>

                        <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.8 }}>
                           Bu süreçte edindiğim tecrübeler beni 'semptom odaklı' değil, 'kaynak odaklı' bir yaklaşıma yöneltti. Bugün kliniğimde; bir diz ağrısının arkasındaki çene eklemi (TME) düzensizliğini veya kronik bir bel ağrısının temelindeki solunum mekaniği bozukluğunu analiz ederek, hastalarımı bir bütün olarak değerlendiriyorum. </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{ padding: '10px', backgroundColor: 'rgba(0, 212, 255, 0.1)', borderRadius: '10px', color: 'var(--secondary)' }}>
                                    <GraduationCap size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700, marginBottom: '0.25rem', fontSize: '1.1rem' }}>Kanıta Dayalı </h4>
                                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Güncel fizyoterapi takibi</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{ padding: '10px', backgroundColor: 'rgba(0, 212, 255, 0.1)', borderRadius: '10px', color: 'var(--secondary)' }}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700, marginBottom: '0.25rem', fontSize: '1.1rem' }}>Deneyim</h4>
                                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Bilimsel altyapı ve Klinik Deneyim</p>
                                </div>
                            </div>
                        </div>

                        <blockquote style={{
                            marginTop: '3rem',
                            paddingLeft: '1.5rem',
                            borderLeft: '4px solid var(--secondary)',
                            fontStyle: 'italic',
                            fontSize: '1.2rem',
                            color: 'var(--primary)'
                        }}>
                            "Ağrı bir sonuçtur, biz kaynağı iyileştiriyoruz"
                        </blockquote>
                    </div>
                </div>
            </div>

            <style>{`
        @media (min-width: 992px) {
          #about > div > div { grid-template-columns: 2fr 3fr !important; }
          #about-image-side { display: block !important; }
        }
      `}</style>
        </section>
    );
};

export default About;
