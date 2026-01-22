// Simple JavaScript for TirtaCare

// Toggle mobile menu (if needed)
function toggleMenu() {
    const menu = document.querySelector('.mobile-menu');
    menu.classList.toggle('hidden');
}

// Form validation for booking
function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    if (!name || !email || !phone) {
        alert('Harap isi semua field yang diperlukan.');
        return false;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Email tidak valid.');
        return false;
    }
    
    return true;
}

// Show success message after form submission
function showSuccess() {
    if (validateForm()) {
        document.getElementById('booking-form').style.display = 'none';
        document.getElementById('success-message').style.display = 'block';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('TirtaCare website loaded');
    
    // Add event listeners if forms exist
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showSuccess();
        });
    }
});
