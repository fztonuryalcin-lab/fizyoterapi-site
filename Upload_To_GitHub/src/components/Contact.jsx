import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section" style={{ backgroundColor: 'var(--background)' }}>
            <div className="container">
                <h2 className="section-title">İletişim</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr)',
                    gap: '3rem',
                    backgroundColor: 'var(--surface)',
                    borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-lg)',
                    overflow: 'hidden'
                }}>
                    {/* Contact Information Panel */}
                    <div style={{
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        padding: '4rem 3rem',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            bottom: '-50px',
                            right: '-50px',
                            width: '200px',
                            height: '200px',
                            backgroundColor: 'rgba(0, 212, 255, 0.1)',
                            borderRadius: '50%',
                            zIndex: 1
                        }}></div>

                        <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'white', position: 'relative', zIndex: 2 }}>
                            Randevu Alın
                        </h3>
                        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '3rem', lineHeight: 1.6, position: 'relative', zIndex: 2 }}>
                            Sorularınız için bizimle iletişime geçin veya online randevu talebinde bulunun. En kısa sürede size dönüş yapacağız.
                        </p>

                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', zIndex: 2 }}>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <MapPin size={24} color="var(--secondary)" />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'white' }}>Adres</h4>
                                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>Ege Yıldız Sitesi Kozyatağı, Kadıköy / İstanbul</p>
                                </div>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <Phone size={24} color="var(--secondary)" />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'white' }}>Telefon</h4>
                                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>+90 507 294 99 00</p>
                                </div>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <Mail size={24} color="var(--secondary)" />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'white' }}>E-posta</h4>
                                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>fztonuryalcin@gmail.com</p>
                                </div>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <Clock size={24} color="var(--secondary)" />
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'white' }}>Çalışma Saatleri</h4>
                                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>Pazartesi - Cumartesi<br />09:00 - 21:00</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Form Panel */}
                    <div style={{ padding: '4rem 3rem' }} className="contact-form-panel">
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--primary)' }}>
                            Sizi Arayalım
                        </h3>
                        <form action="https://formsubmit.co/fztonuryalcin@gmail.com" method="POST" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <input type="hidden" name="_subject" value="Web Sitesi: Yeni İletişim Formu Mesajı" />
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_autoresponse" value="Mesajınız kliniğimize ulaşmıştır. En kısa sürede sizinle iletişime geçeceğiz. Sağlıklı günler dileriz." />
                            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="name" style={{ fontWeight: 500, color: 'var(--text)' }}>Adınız Soyadınız</label>
                                    <input type="text" id="name" name="name" required style={{
                                        padding: '1rem',
                                        borderRadius: 'var(--radius)',
                                        border: '1px solid var(--border)',
                                        outline: 'none',
                                        fontFamily: 'inherit',
                                        transition: 'border-color 0.3s',
                                        ':focus': { borderColor: 'var(--secondary)' }
                                    }} placeholder="Adınız Soyadınız" />
                                </div>
                                <div style={{ flex: '1 1 calc(50% - 0.75rem)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="phone" style={{ fontWeight: 500, color: 'var(--text)' }}>Telefon Numaranız</label>
                                    <input type="tel" id="phone" name="phone" required style={{
                                        padding: '1rem',
                                        borderRadius: 'var(--radius)',
                                        border: '1px solid var(--border)',
                                        outline: 'none',
                                        fontFamily: 'inherit',
                                        transition: 'border-color 0.3s'
                                    }} placeholder="0 (5__) ___ __ __" />
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="message" style={{ fontWeight: 500, color: 'var(--text)' }}>Mesajınız (Opsiyonel)</label>
                                <textarea id="message" name="message" rows="4" style={{
                                    padding: '1rem',
                                    borderRadius: 'var(--radius)',
                                    border: '1px solid var(--border)',
                                    outline: 'none',
                                    fontFamily: 'inherit',
                                    resize: 'vertical'
                                }} placeholder="Şikayetiniz veya belirtmek istediğiniz diğer detaylar..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                Gönder <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Google Maps Embed */}
                <div style={{
                    marginTop: '3rem',
                    borderRadius: 'var(--radius)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-lg)',
                    height: '400px',
                    width: '100%'
                }}>
                    <iframe 
                        src="https://maps.google.com/maps?q=Fizyoterapist%20Onur%20Yal%C3%A7%C4%B1n,%20Kozyata%C4%9F%C4%B1,%20Kad%C4%B1k%C3%B6y&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen="" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps Location">
                    </iframe>
                </div>
            </div>
            <style>{`
        @media (min-width: 992px) {
          #contact > div > div:first-of-type { grid-template-columns: 2fr 3fr !important; }
        }
        input:focus, textarea:focus { border-color: var(--secondary) !important; box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1); }
      `}</style>
        </section>
    );
};

export default Contact;
