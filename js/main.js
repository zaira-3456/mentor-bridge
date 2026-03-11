// --- GLOBALS & SHARED LOGIC ---

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(17, 34, 80, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

// --- Modal Logic (lazy DOM lookups to avoid null at page load) ---

let currentMode = 'login';

function openModal(mode) {
    const overlay = document.getElementById('modal-overlay');
    const formModal = document.getElementById('form-modal');
    const successModal = document.getElementById('success-modal');
    if (!overlay || !formModal || !successModal) return;

    currentMode = mode;
    updateModalUI();
    overlay.classList.add('active');
    successModal.classList.add('hidden');
    formModal.classList.remove('hidden');
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    const simulationForm = document.getElementById('simulation-form');
    if (overlay) overlay.classList.remove('active');
    if (simulationForm) setTimeout(() => simulationForm.reset(), 300);
}

function switchModalMode() {
    currentMode = currentMode === 'login' ? 'register' : 'login';
    updateModalUI();
}

function updateModalUI() {
    const pwdGroup = document.getElementById('password-group');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const submitBtn = document.getElementById('modal-submit-btn');
    const switchText = document.getElementById('modal-switch-text');
    if (!pwdGroup || !modalTitle || !modalSubtitle || !submitBtn || !switchText) return;

    pwdGroup.classList.remove('hidden');

    if (currentMode === 'login') {
        modalTitle.textContent = 'Acceso al Portal';
        modalSubtitle.textContent = 'Ingrese sus credenciales corporativas';
        submitBtn.textContent = 'Ingresar';
        switchText.innerHTML = '¿Requiere acceso? <a href="#" onclick="switchModalMode()">Solicitar registro</a>';
    } else if (currentMode === 'register') {
        modalTitle.textContent = 'Registro de Usuario';
        modalSubtitle.textContent = 'Complete sus datos para crear un perfil profesional';
        submitBtn.textContent = 'Procesar Registro';
        switchText.innerHTML = '¿Ya dispone de cuenta? <a href="#" onclick="switchModalMode()">Ingresar al portal</a>';
    } else if (currentMode === 'registerMentor') {
        modalTitle.textContent = 'Postulación de Mentor';
        modalSubtitle.textContent = 'Inicie el proceso de validación de su perfil ejecutivo.';
        submitBtn.textContent = 'Enviar Postulación';
        switchText.innerHTML = '¿Busca asesoría? <a href="#" onclick="openModal(\'register\')">Regístrese aquí</a>';
        pwdGroup.classList.add('hidden');
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('modal-submit-btn');
    const formModal = document.getElementById('form-modal');
    const successModal = document.getElementById('success-modal');
    if (!submitBtn || !formModal || !successModal) return;

    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando solicitud...';

    setTimeout(() => {
        formModal.classList.add('hidden');
        successModal.classList.remove('hidden');
        submitBtn.textContent = 'Ingresar';
    }, 1000);
}


// Booking modal close
function closeBookingModal() {
    const bookingOverlay = document.getElementById('booking-modal-overlay');
    if (bookingOverlay) bookingOverlay.classList.remove('active');
}

function handleBookingSubmit(e) {
    e.preventDefault();
    closeBookingModal();

    const overlay = document.getElementById('modal-overlay');
    const formModal = document.getElementById('form-modal');
    const successModal = document.getElementById('success-modal');
    if (overlay && formModal && successModal) {
        overlay.classList.add('active');
        formModal.classList.add('hidden');
        successModal.classList.remove('hidden');
    }
}
