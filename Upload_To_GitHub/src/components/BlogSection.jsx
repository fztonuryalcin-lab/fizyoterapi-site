import React from 'react';
import { BookOpen } from 'lucide-react';

const BlogSection = () => {
    const blogs = [
        {
            id: 1,
            title: "Kadıköy Kozyatağı'nda Bütüncül Fizyoterapi Yaklaşımı",
            category: "Tedavilere Özgü",
            excerpt: "Kadıköy Kozyatağı lokasyonunda, hastalarımıza şikayetlerin ana kaynağına inerek kalıcı çözümler sunan modern fizyoterapi yaklaşımlarımızı anlattığımız bu yazımızda postür bozuklukları ve kronik ağrı döngüsünden nasıl kurtulabileceğinizi inceliyoruz.",
            date: "Güncel Eğitim"
        },
        {
            id: 2,
            title: "Klinik Pilates ve Nörogelişimsel Yoga ile Tanışın",
            category: "Eğitim & Egzersiz",
            excerpt: "Hareket analizlerinizi doğru değerlendirmek ve tedaviye özgü birebir fizyoterapist eşliğinde çalışmanın avantajları nelerdir? Klinik pilates ve nörogelişimsel yoga'nın beden farkındalığına, stres yönetimine ve ağrısız yaşama katkılarını keşfedin.",
            date: "Eğitim Serisi"
        },
        {
            id: 3,
            title: "Çene Eklemi ve Omurga Sağlığı Bağlantısı",
            category: "Fizyoterapi Uzmanlığı",
            excerpt: "Sürekli tekrarlayan boyun ve baş ağrılarınızın sebebi çene eklemi disfonksiyonları ya da diş sıkma problemi olabilir. Kadıköy Kozyatağı kliniğimizde gerçekleştirdiğimiz detaylı değerlendirmelerin neden bu kadar önemli olduğunu öğrenin.",
            date: "Tedavi Süreçleri"
        }
    ];

    return (
        <section id="blog" className="section" style={{ backgroundColor: 'var(--surface)' }}>
            <div className="container">
                <h2 className="section-title">Blog ve Öne Çıkanlar</h2>
                <div style={{ textAlign: 'center', marginBottom: '4rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
                    Sağlıklı bir bedene giden yolda bilmeniz gereken güncel bilgiler, <span style={{fontWeight: 600}}>Kadıköy Kozyatağı fizyoterapi ve eğitim merkezimizde</span> uyguladığımız tedavi süreçleri hakkında öne çıkanlar.
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {blogs.map((blog) => (
                        <div key={blog.id} className="blog-card" style={{
                            backgroundColor: 'var(--background)',
                            borderRadius: 'var(--radius)',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow)',
                            transition: 'var(--transition)'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'var(--shadow)';
                            }}
                        >
                            <div style={{ padding: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
                                    <BookOpen size={16} />
                                    <span>{blog.category}</span>
                                    <span style={{ margin: '0 0.5rem', color: 'var(--text-light)' }}>•</span>
                                    <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>{blog.date}</span>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--primary)', lineHeight: 1.4 }}>
                                    {blog.title}
                                </h3>
                                <p style={{ color: 'var(--text-light)', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                                    {blog.excerpt}
                                </p>
                                <a href="#contact" style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--secondary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--primary)'}>
                                    Detaylı Bilgi İçin İletişime Geçin &rarr;
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
