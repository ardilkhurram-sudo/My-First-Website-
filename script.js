// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Reservation Form Submission
document.querySelector('.reservation-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const reservationData = Object.fromEntries(formData);

    // In a real application, you would send this data to a server
    // For now, we'll just show an alert
    alert(`Reservation request submitted!\n\nName: ${reservationData.name}\nDate: ${reservationData.date}\nTime: ${reservationData.time}\nGuests: ${reservationData.guests}`);

    // Reset form
    this.reset();
});

// Online Order Form Submission
document.querySelector('.order-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const orderData = Object.fromEntries(formData);

    // In a real application, you would send this data to a server
    // For now, we'll just show an alert with order details
    alert(`Order submitted successfully!\n\nDish: ${orderData.dishSelection}\nQuantity: ${orderData.quantity}\nSpecial Instructions: ${orderData.specialInstructions || 'None'}`);

    // Reset form
    this.reset();
});

// Contact Form Submission
document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const contactData = Object.fromEntries(formData);

    // In a real application, you would send this data to a server
    // For now, we'll just show an alert
    alert(`Thank you for your message, ${contactData.fullName}! We'll get back to you soon.`);

    // Reset form
    this.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Menu category filtering (will be used in menu page)
document.querySelectorAll('.category-btn')?.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Add active class to clicked button
        this.classList.add('active');

        // In a real implementation, you would filter menu items here
        const category = this.getAttribute('data-category');
        console.log(`Filtering by category: ${category}`);
    });
});