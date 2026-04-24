import React from 'react';
import { Activity, Beaker, Bone, UserPlus, HeartPulse, BrainCircuit } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: "Bütüncül Manuel Terapi: Fasya ve Visseral Yaklaşım",
            description: "Kronik ve geçmeyen ağrıların temelinde yatan fasyal kısıtlılıklar ve iç organ (visseral) gerginlikleri üzerine yoğunlaşıyoruz. Osteopatik Manuel Terapi teknikleri ve fasyal manipülasyon ile dokular arasındaki akışkanlığı yeniden sağlıyor; bedenin mekanik yükünü hafifleterek kendi kendini iyileştirme mekanizmalarını aktive ediyoruz.",
            icon: <Activity size={40} color="var(--primary)" />
        },
        {
            title: "TME (Çene Eklemi) Disfonksiyonu ve Diş Sıkma Tedavisi",
            description: "Diş sıkma (bruksizm), çene kilitlenmesi, eklem sesi ve kronik baş ağrısı gibi TME (Temporomandibuler Eklem) problemlerinde bütüncül bir yaklaşım sunuyoruz. Çene ekleminin boyun omurgası, fasyal zincirler ve pelvik taban ile olan biyomekanik bağını analiz ederek; manuel terapi ve Orofasiyal Ağrı yönetimi teknikleriyle kalıcı rahatlama sağlıyoruz.",
            icon: <Bone size={40} color="var(--primary)" />
        },
        {
            title: "İleri Düzey Pelvik Taban Rehabilitasyonu",
            description: "Kadın ve erkeklerde görülen idrar kaçırma, kronik pelvik ağrı, kabızlık ve koksidini (kuyruk sokumu ağrısı) gibi şikayetlerde İleri Düzey Pelvik Taban Rehabilitasyonu uyguluyoruz. Pelvik tabanı vücudun basınç yönetim merkezi olarak ele alıyor; karın içi basınç dengesi, solunum mekaniği ve visseral (iç organ) hareketlilik ile bütüncül bir çözüm sunuyoruz.",
            icon: <Beaker size={40} color="var(--primary)" />
        },
        {
            title: "3 Boyutlu Skolyoz Tedavisi (Schroth Metodu)",
            description: "Skolyoz ve kifoz rehabilitasyonunda dünya çapında altın standart kabul edilen Schroth Metodu ile kişiye özel, asimetrik düzeltme prensiplerini uyguluyoruz. Vücudun doğal stabilizasyon sistemi olan DSSA (Dinamik Stabilizatör Sistem Aktivasyonu) ile omurganın dengesini sağlıyor; eğriliğin ilerlemesini durdurarak postüral kapasiteyi en üst seviyeye çıkarmayı hedefliyoruz.",
            icon: <UserPlus size={40} color="var(--primary)" />
        },
        {
            title: "Sinir Sistemi Regülasyonu ve 360° Solunum",
            description: "Oxygen Advantage metodu ile fonksiyonel solunum kapasitenizi artırırken; otonom sinir sistemi regülasyonu ile bedenin kronik stres yanıtını dengeliyoruz. Vagus siniri uyarımı ve doğru nefes mekaniği sayesinde, kronik yorgunluktan sinir sistemi hassasiyetine kadar geniş bir yelpazede bütüncül denge sağlıyoruz.",
            icon: <HeartPulse size={40} color="var(--primary)" />
        },
        {
            title: "Duyu Bütünleme ve Nörosensörüyel Yaklaşım",
            description: "Vücudun dış dünyadan ve kendi dokularından gelen duyusal bilgileri (dokunma, denge, derin duyu vb.) organize etme sürecini destekliyoruz. Duyu Bütünleme prensipleriyle, hareket planlama bozukluklarından duyusal hassasiyetlere kadar geniş bir alanda nörolojik temelli çözümler sunarak; kişinin günlük yaşam aktivitelerindeki fonksiyonelliğini ve bedensel farkındalığını artırmayı hedefliyoruz.",
            icon: <BrainCircuit size={40} color="var(--primary)" />
        },
        {
            title: "Klinik Pilates",
            description: "Fizyoterapist eşliğinde, klinik değerlendirme sonrası kişiye özel tasarlanan egzersiz programı ile duruş bozukluklarını (postür) düzeltiyor, omurga sağlığını destekliyor ve kas kuvvet dengesizliklerini gideriyoruz. Sakatlanma riskini minimuma indiren güvenli egzersiz yaklaşımları uyguluyoruz.",
            icon: <Activity size={40} color="var(--primary)" />
        },
        {
            title: "Nörogelişimsel Yoga",
            description: "Sinir sisteminin esnekliğini artırmak ve zihin-beden bütünlüğünü sağlamak için nörofizyolojik ilkelere dayalı yoga teknikleri uyguluyoruz. Vücut farkındalığını geliştirirken, kronik ağrı ve stres kaynaklı gerginlikleri hafifleterek bedensel ve ruhsal kalıcı rahatlama sunuyoruz.",
            icon: <Activity size={40} color="var(--primary)" />
        },
        {
            title: "Klinik Masaj",
            description: "Tıbbi tedaviye destek amacıyla uygulanan klinik masajla, kaslardaki düğümlenmeleri (tetik noktalar) çözüyor, kan dolaşımını hızlandırıyor ve fasyal kısıtlılıkları açarak lokal doku iyileşmesini ciddi oranda destekliyoruz.",
            icon: <BrainCircuit size={40} color="var(--primary)" />
        }
    ];

    return (
        <section id="services" className="section" style={{ backgroundColor: 'var(--background)' }}>
            <div className="container">
                <h2 className="section-title">Tedavi Yaklaşımlarımız</h2>
                <div style={{ textAlign: 'center', marginBottom: '4rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
                    Bilimsel kanıtları bütüncül bir bakış açısıyla harmanlayarak; omurga sağlığından çene eklemine, pelvik tabandan duyusal regülasyona kadar geniş bir spektrum sunuyoruz</div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service, index) => (
                        <div key={index} className={`service-card animate-fade-in-up delay-${(index % 3 + 1) * 100}`} style={{
                            backgroundColor: 'var(--surface)',
                            borderRadius: 'var(--radius)',
                            padding: '2.5rem',
                            boxShadow: 'var(--shadow)',
                            transition: 'var(--transition)',
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            border: '1px solid transparent'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                                e.currentTarget.style.borderColor = 'var(--secondary)';
                                e.currentTarget.querySelector('.service-icon').style.backgroundColor = 'var(--secondary)';
                                e.currentTarget.querySelector('.service-icon').style.color = 'white';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'var(--shadow)';
                                e.currentTarget.style.borderColor = 'transparent';
                                e.currentTarget.querySelector('.service-icon').style.backgroundColor = 'rgba(0, 212, 255, 0.1)';
                                e.currentTarget.querySelector('.service-icon').style.color = 'var(--primary)';
                            }}>
                            <div className="service-icon" style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1.5rem',
                                transition: 'var(--transition)',
                                color: 'var(--primary)'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)', fontWeight: 700 }}>
                                {service.title}
                            </h3>
                            <p style={{ color: 'var(--text-light)', lineHeight: 1.7 }}>
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
