// --- MENTORS LOGIC (Only runs on mentores.html) ---

const mentors = [
    {
        id: 1,
        name: "Ing. Carlos Villagrán",
        role: "Ex-Director Operativo",
        company: "Global Logistics Inc.",
        category: "negocios",
        // Elderly man with white hair and grey stubble, suit
        image: "https://images.unsplash.com/photo-1581579186913-45ac3e6efe93?q=80&w=400&auto=format&fit=crop",
        tags: ["Estrategia Operativa", "B2B", "Liderazgo Ejecutivo"],
        rating: 4.8,
        price: 15
    },
    {
        id: 2,
        name: "Lic. Elena Rostova",
        role: "CTO Retirada",
        company: "Innovate Systems",
        category: "tecnologia",
        // Elderly woman with white short hair smiling
        image: "https://images.unsplash.com/photo-1552234994-66ba234fd569?q=80&w=400&auto=format&fit=crop",
        tags: ["Arquitectura Cloud", "Transformación Digital", "Gobierno TI"],
        rating: 5.0,
        price: 20
    },
    {
        id: 3,
        name: "Mtro. Miguel Ángel Ruiz",
        role: "Ex-CFO",
        company: "Banco Trasatlántico",
        category: "finanzas",
        // Elderly man with glasses and grey hair, formal look
        image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop",
        tags: ["Fusiones y Adquisiciones", "Capital de Riesgo", "Contraloría"],
        rating: 4.9,
        price: 18
    },
    {
        id: 4,
        name: "Dra. Laura Jiménez",
        role: "Socia Consultora Retirada",
        company: "Management Group",
        category: "negocios",
        // Older woman with silver hair and warm smile
        image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400&auto=format&fit=crop",
        tags: ["Gestión del Cambio", "Desarrollo Organizacional", "Agile"],
        rating: 4.9,
        price: 15
    },
    {
        id: 5,
        name: "Ing. Roberto Suárez",
        role: "Ex-Presidente de Consejo",
        company: "Retail Corp",
        category: "negocios",
        // Very senior man, white hair and beard, authoritative expression
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
        tags: ["Expansión Comercial", "Retail", "Gobernanza"],
        rating: 4.7,
        price: 12
    },
    {
        id: 6,
        name: "Lic. Carmen López",
        role: "Ex-Directora de Inversiones",
        company: "Capital Wealth Partners",
        category: "finanzas",
        // Elegant senior woman, clearly over 65
        image: "https://images.unsplash.com/photo-1583195764036-46272ebbece5?q=80&w=400&auto=format&fit=crop",
        tags: ["Estructuración Financiera", "Wealth Management"],
        rating: 5.0,
        price: 25
    }
];

const mentorsContainer = document.getElementById('mentors-container');
const categoryFilter = document.getElementById('category-filter');

function renderMentors(filterCategory = 'all') {
    if(!mentorsContainer) return;
    mentorsContainer.innerHTML = '';
    
    const filteredMentors = filterCategory === 'all' 
        ? mentors 
        : mentors.filter(m => m.category === filterCategory);

    filteredMentors.forEach(mentor => {
        const tagsHtml = mentor.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        
        const card = document.createElement('div');
        card.className = 'mentor-card';
        card.innerHTML = `
            <div class="m-header">
                <img src="${mentor.image}" alt="${mentor.name}" class="m-avatar">
                <div class="m-info">
                    <h3>${mentor.name}</h3>
                    <div class="m-role">${mentor.role} | ${mentor.company}</div>
                </div>
            </div>
            <div class="m-tags">
                ${tagsHtml}
            </div>
            <div class="m-footer">
                <div class="m-rate"><i class="fa-solid fa-star" style="color:#E0C58F; margin-right:4px;"></i>${mentor.rating}</div>
                <div class="m-price">$${mentor.price}<span>/hora USD</span></div>
                <button class="btn btn-primary" onclick="openBookingModal(${mentor.id})">Solicitar</button>
            </div>
        `;
        mentorsContainer.appendChild(card);
    });
}

function openBookingModal(mentorId) {
    const mentor = mentors.find(m => m.id === mentorId);
    if (!mentor) return;
    const bookingOverlay = document.getElementById('booking-modal-overlay');
    const detailsDiv = document.getElementById('booking-mentor-details');
    
    if(detailsDiv && bookingOverlay) {
        detailsDiv.innerHTML = `
            <img src="${mentor.image}" alt="${mentor.name}">
            <div>
                <h4>${mentor.name}</h4>
                <p>${mentor.role}</p>
            </div>
        `;
        bookingOverlay.classList.add('active');
    }
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderMentors();
    if(categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            renderMentors(e.target.value);
        });
    }
});
