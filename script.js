// Funciones de interacción
function explorar() {
    document.getElementById('tech').scrollIntoView({ behavior: 'smooth' });
    mostrarNotificacion('🚀 Bienvenido al futuro del fútbol');
}

function descargarApp() {
    mostrarNotificacion('📱 App disponible pronto en iOS y Android');
}

function comprar(producto) {
    mostrarNotificacion(`🛒 Producto ${producto} añadido al carrito`);
}

function enviarContacto(event) {
    event.preventDefault();
    mostrarNotificacion('✉️ Mensaje enviado correctamente. ¡Pronto nos pondremos en contacto!');
    event.target.reset();
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #00ff88;
        color: black;
        padding: 20px 30px;
        border-radius: 10px;
        font-weight: bold;
        z-index: 2000;
        animation: slideIn 0.5s ease;
        box-shadow: 0 0 20px rgba(0,255,136,0.5);
    `;
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notificacion.remove(), 500);
    }, 3000);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll para navegación
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('🚀 Smart Guayos D - Página cargada correctamente');