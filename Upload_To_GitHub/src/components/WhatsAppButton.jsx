import React from 'react';

const WhatsAppButton = () => {
    return (
        <a 
            href="https://wa.me/905072949900?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Randevu/bilgi%20almak%20istiyorum." 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
                position: 'fixed',
                bottom: '30px',
                right: '30px',
                backgroundColor: '#25d366',
                color: 'white',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                zIndex: 1000,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
            }}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.4)';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
            }}
            aria-label="WhatsApp ile iletişime geçin"
        >
            <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                width="35" 
                height="35" 
                fill="currentColor"
            >
                <path d="M12.031 0C5.394 0 0 5.395 0 12.03c0 2.12.553 4.184 1.603 6.002L.15 23.364l5.48-1.436a12.016 12.016 0 0 0 6.401 1.84h.004c6.636 0 12.033-5.396 12.033-12.033S18.667 0 12.031 0zm0 21.768c-1.794 0-3.55-.483-5.09-1.396l-.365-.216-3.785.992.993-3.69-.237-.378A9.975 9.975 0 0 1 2.004 12.03c0-5.526 4.498-10.025 10.03-10.025 2.68 0 5.197 1.042 7.09 2.937a10.007 10.007 0 0 1 2.936 7.089c-.002 5.525-4.5 10.024-10.029 10.024v.013h-.001zm5.503-7.518c-.302-.152-1.785-.882-2.062-.983-.277-.101-.48-.152-.682.152-.202.303-.781.983-.958 1.185-.177.202-.354.227-.656.076-1.5-.758-2.613-1.47-3.616-2.906-.258-.367.256-.341.846-1.52.076-.151.038-.278-.038-.43-.075-.15-1.026-2.47-1.405-3.382-.367-.882-.744-.761-1.02-.774-.252-.013-.528-.015-.805-.015s-.73.101-1.107.505c-.378.405-1.438 1.404-1.438 3.424s1.473 3.968 1.675 4.237c.202.269 2.88 4.398 6.983 6.171 2.766 1.192 3.822 1.285 4.545 1.07.828-.246 2.544-1.04 2.903-2.046.358-1.006.358-1.868.251-2.046-.107-.177-.384-.278-.686-.429z" />
            </svg>
        </a>
    );
};

export default WhatsAppButton;
