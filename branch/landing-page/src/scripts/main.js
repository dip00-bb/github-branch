// This file contains the JavaScript code for the landing page.
// Add your interactive functionality below.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = form.querySelector('input[name="name"]').value;
            const email = form.querySelector('input[name="email"]').value;

            if (name && email) {
                alert(`Thank you for signing up, ${name}!`);
                form.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    const scrollToTopButton = document.getElementById('scrollToTopBtn');
    if (scrollToTopButton) {
        scrollToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});