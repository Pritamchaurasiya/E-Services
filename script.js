document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const originalBtnText = submitBtn.innerText;

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous success messages
            const existingMsg = form.querySelector('.success-message');
            if (existingMsg) {
                existingMsg.remove();
            }

            // 1. Loading State
            submitBtn.disabled = true;
            submitBtn.setAttribute('aria-busy', 'true');
            submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Sending...';

            // Simulate API call
            setTimeout(() => {
                // 2. Success State
                submitBtn.disabled = false;
                submitBtn.removeAttribute('aria-busy');
                submitBtn.innerText = originalBtnText;

                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message';
                successMsg.setAttribute('role', 'status');
                successMsg.innerText = 'Message sent successfully! We will contact you soon.';

                form.reset();
                form.appendChild(successMsg);

                // Remove message after 5 seconds
                setTimeout(() => {
                    if (successMsg.parentNode) {
                        successMsg.remove();
                    }
                }, 5000);
            }, 1500);
        });
    }
});
