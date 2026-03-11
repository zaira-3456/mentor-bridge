// --- REVIEWS LOGIC (Only runs on resenas.html) ---

const reviews = [
    {
        id: 1,
        author: "David M.",
        position: "Fundador Startup Logística",
        mentorSession: "Ing. Roberto Gómez",
        rating: 5,
        text: "La sesión superó mis expectativas. El Ing. Gómez comprendió inmediatamente nuestros cuellos de botella operativos y sugirió una reestructuración de rutas que redujo nuestros costos en un 15% en el primer trimestre.",
        date: "Hace 2 semanas"
    },
    {
        id: 2,
        author: "Valeria C.",
        position: "Líder de Proyecto IT",
        mentorSession: "Lic. Elena Rostova",
        rating: 5,
        text: "Invaluable perspectiva técnica y estratégica. Elena nos guió en la transición a una arquitectura de microservicios, evitando riesgos severos que no habíamos contemplado en nuestro plan original.",
        date: "Hace 1 mes"
    },
    {
        id: 3,
        author: "Fernando L.",
        position: "Analista Financiero",
        mentorSession: "Mtro. Miguel Ángel Ruiz",
        rating: 4,
        text: "Muy buena sesión para clarificar dudas sobre la valoración de la empresa para nuestra ronda Semilla. Miguel aportó ejemplos reales muy útiles. Me habría gustado un poco más de tiempo para preguntas finales.",
        date: "Hace 2 meses"
    },
    {
        id: 4,
        author: "Sofía T.",
        position: "Gerente Regional",
        mentorSession: "Dra. Laura Jiménez",
        rating: 5,
        text: "La Dra. Jiménez posee una capacidad extraordinaria para analizar conflictos organizacionales. Sus marcos de trabajo ágiles nos ayudaron a sincronizar equipos que llevaban meses trabajando en silos.",
        date: "Hace 3 meses"
    }
];

const reviewsContainer = document.getElementById('reviews-container');

function renderReviews() {
    if(!reviewsContainer) return;
    
    reviews.forEach(review => {
        const starsHtml = Array.from({length: 5}, (_, i) => {
            return `<i class="fa-solid fa-star" style="color: ${i < review.rating ? '#E0C58F' : '#e2e8f0'}; font-size: 0.9rem;"></i>`;
        }).join('');

        const card = document.createElement('div');
        card.className = 'card review-card'
        card.style.padding = '2rem';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <div>
                    <div style="font-weight: 700; color: var(--secondary);">${review.author}</div>
                    <div style="font-size: 0.85rem; color: var(--text-muted);">${review.position}</div>
                </div>
                <div>${starsHtml}</div>
            </div>
            <p style="font-size: 0.95rem; color: var(--text-main); flex-grow: 1; font-style: italic;">"${review.text}"</p>
            <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--text-muted);">
                <span>Sesión con: <strong style="color: var(--primary);">${review.mentorSession}</strong></span>
                <span>${review.date}</span>
            </div>
        `;

        reviewsContainer.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', renderReviews);
