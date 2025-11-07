document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const messageElement = document.getElementById('message');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');

    form.addEventListener('submit', (event) => {
    
        event.preventDefault();


        messageElement.textContent = '';
        messageElement.className = 'message';



        if (passwordInput.value !== confirmPasswordInput.value) {
            showMessage('Error: Passwords do not match!', 'error');
            return;
        }

        if (passwordInput.value.length < 6) {
            showMessage('Error: Password must be at least 6 characters long.', 'error');
            return;
        }

        

        
        const userData = {
            username: document.getElementById('username').value,
            email: document.getElementById('email').value,
            password: passwordInput.value
        };

        console.log('Form Submitted. User Data:', userData);

    
        showMessage('Success! Account registered.', 'success');
        form.reset(); // Clear the form fields
    });

    
    function showMessage(text, type) {
        messageElement.textContent = text;
        messageElement.classList.add(type);
    }
});