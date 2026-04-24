import React from 'react';
import { Monitor, Dumbbell, Smile, Activity, Droplet, Zap } from 'lucide-react';

const Conditions = () => {
    const categories = [
        {
            title: "Masa Başı Çalışanlar ve Postüral Sorunlar",
            description: "Uzun süre bilgisayar kullanımı ve hareketsizliğe bağlı gelişen; kronik boyun, omuz ve sırt ağrıları, 'farenjit' benzeri boğaz hassasiyeti yaratan kas gerginlikleri, bel ağrısı ve duruş (postür) bozuklukları.",
            icon: <Monitor size={32} />
        },
        {
            title: "Sporcu Sağlığı ve Alt Ekstremite Problemleri",
            description: "Koşu, fitness veya profesyonel spor sonrası gelişen; diz ağrısı (menisküs, bağ zorlanmaları), kalça sıkışma sendromları, ayak bileği instabilitesi, topuk dikeni ve plantar fasiit gibi fonksiyonel kısıtlılıklar.",
            icon: <Dumbbell size={32} />
        },
        {
            title: "Çene ve Baş Bölgesi (TME)",
            description: "Diş sıkma (bruksizm), çene ekleminden ses gelmesi, ağız açmada kısıtlılık, çene kilitlenmesi ve buna eşlik eden kronik baş ağrıları veya kulak çınlaması hissi.",
            icon: <Smile size={32} />
        },
        {
            title: "Omurga Sağlığı",
            description: "Skolyoz (omurga eğriliği) ve kifozun 3 boyutlu yönetimi, bel ve boyun fıtıkları, kanal daralması ve faset eklem problemleri.",
            icon: <Activity size={32} />
        },
        {
            title: "Pelvik Taban ve Boşaltım Sistemi",
            description: "İdrar kaçırma, pelvik bölgede kronik ağrı, kabızlık, koksidini (kuyruk sokumu ağrısı) ve iç organ kaynaklı yansıyan pelvik gerginlikler.",
            icon: <Droplet size={32} />
        },
        {
            title: "Yaygın ve Sebebi Belirlenemeyen Ağrılar",
            description: "Fibromiyalji, fasyal kısıtlılıklar, sinir sistemi hassasiyeti (sensitizasyon), cerrahi operasyonlar sonrası oluşan doku yapışıklıkları ve kronik yorgunluk.",
            icon: <Zap size={32} />
        }
    ];

    return (
        <section id="conditions" className="section" style={{ backgroundColor: 'var(--surface)' }}>
            <div className="container">
                <h2 className="section-title">HANGİ ŞİKAYETLER İÇİN YANINIZDAYIZ?</h2>
                <p style={{ 
                    textAlign: 'center', 
                    marginBottom: '4rem', 
                    color: 'var(--text-light)', 
                    maxWidth: '800px', 
                    margin: '0 auto 4rem auto',
                    fontSize: '1.1rem'
                }}>
                    Vücudunuzdaki ağrı sadece bir sonuçtur; biz bu ağrıyı doğuran mekanik ve fonksiyonel nedenleri analiz ediyoruz.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '2.5rem'
                }}>
                    {categories.map((item, index) => (
                        <div key={index} className="animate-fade-in-up" style={{ 
                            display: 'flex', 
                            gap: '1.5rem',
                            animationDelay: `${index * 100}ms`,
                            padding: '1.5rem',
                            borderRadius: 'var(--radius)',
                            transition: 'var(--transition)',
                            border: '1px solid var(--border)'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.borderColor = 'var(--secondary)';
                            e.currentTarget.style.backgroundColor = 'rgba(0, 212, 255, 0.02)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border)';
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}>
                            <div style={{
                                flexShrink: 0,
                                width: '60px',
                                height: '60px',
                                borderRadius: '12px',
                                backgroundColor: 'var(--primary)',
                                color: 'var(--secondary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                {item.icon}
                            </div>
                            <div>
                                <h3 style={{ 
                                    fontSize: '1.25rem', 
                                    marginBottom: '0.75rem', 
                                    color: 'var(--primary)', 
                                    fontWeight: 700 
                                }}>
                                    {item.title}
                                </h3>
                                <p style={{ 
                                    color: 'var(--text-light)', 
                                    lineHeight: '1.6',
                                    fontSize: '0.95rem'
                                }}>
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Conditions;
