// Global variables
let currentPage = 'home';

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeName();
    updateCurrentTime();
    setupEventListeners();
    setInterval(updateCurrentTime, 1000);
});

// Name initialization
function initializeName() {
    let userName = localStorage.getItem('userName');
    if (!userName) {
        userName = prompt('Please enter your name:') || 'Guest';
        localStorage.setItem('userName', userName);
    }
    
    const welcomeMessage = document.getElementById('welcome-message');
    welcomeMessage.textContent = `Hi ${userName}, Welcome To Website`;
}

// Current time update
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleString('en-GB', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Jakarta',
        timeZoneName: 'short'
    });
    
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// Page navigation
function showHome() {
    showPage('home');
}

function showProfile() {
    showPage('profile');
}

function showPortfolio() {
    showPage('home'); // Portfolio redirects to home for now
    document.querySelector('.headquarters').scrollIntoView({ behavior: 'smooth' });
}

function showContact() {
    showPage('home');
    document.querySelector('.contact-form').scrollIntoView({ behavior: 'smooth' });
}

function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const targetPage = document.getElementById(pageName + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    currentPage = pageName;
    
    // Close mobile menu if open
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.remove('active');
}

// Event listeners setup
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Form submission
    const messageForm = document.getElementById('messageForm');
    messageForm.addEventListener('submit', handleFormSubmit);
    
    // Real-time form updates
    const formInputs = messageForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', updateFormDisplay);
        input.addEventListener('change', updateFormDisplay);
    });
    
    // Modal close
    const modal = document.getElementById('resultModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Close mobile menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// Form submission handler
function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Validation
    if (!validateForm(data)) {
        return;
    }
    
    // Display results in modal
    displayFormResult(data);
    
    // Reset form
    event.target.reset();
    updateFormDisplay();
}

// Form validation
function validateForm(data) {
    const errors = [];
    
    if (!data.nama || data.nama.trim().length < 2) {
        errors.push('Nama harus diisi minimal 2 karakter');
    }
    
    if (!data.tanggal) {
        errors.push('Tanggal lahir harus diisi');
    }
    
    if (!data.gender) {
        errors.push('Jenis kelamin harus dipilih');
    }
    
    if (!data.pesan || data.pesan.trim().length < 10) {
        errors.push('Pesan harus diisi minimal 10 karakter');
    }
    
    if (errors.length > 0) {
        alert('Terdapat kesalahan:\n' + errors.join('\n'));
        return false;
    }
    
    return true;
}

// Display form result in modal
function displayFormResult(data) {
    const resultDiv = document.getElementById('formResult');
    const birthDate = new Date(data.tanggal);
    const formattedDate = birthDate.toLocaleDateString('id-ID');
    
    resultDiv.innerHTML = `
        <h3>Data yang Anda kirimkan:</h3>
        <p><strong>Nama:</strong> ${data.nama}</p>
        <p><strong>Tanggal Lahir:</strong> ${formattedDate}</p>
        <p><strong>Jenis Kelamin:</strong> ${data.gender}</p>
        <p><strong>Pesan:</strong> ${data.pesan}</p>
        <p><strong>Waktu Submit:</strong> ${new Date().toLocaleString('id-ID')}</p>
    `;
    
    const modal = document.getElementById('resultModal');
    modal.style.display = 'block';
}

// Update form display in real-time
function updateFormDisplay() {
    const namaValue = document.getElementById('nama').value;
    const tanggalValue = document.getElementById('tanggal').value;
    const genderValue = document.querySelector('input[name="gender"]:checked')?.value;
    const pesanValue = document.getElementById('pesan').value;
    
    // Update display elements
    if (tanggalValue) {
        const birthDate = new Date(tanggalValue);
        const formattedDate = birthDate.toLocaleDateString('id-ID');
        document.getElementById('birth-display').textContent = formattedDate;
    }
    
    if (genderValue) {
        document.getElementById('gender-display').textContent = genderValue;
    }
    
    if (pesanValue) {
        document.getElementById('message-display').textContent = pesanValue;
    }
}

// Smooth scrolling for internal links
document.addEventListener('click', function(event) {
    if (event.target.getAttribute('href')?.startsWith('#')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});
