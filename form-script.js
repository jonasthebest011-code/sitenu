document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const submitButton = document.getElementById('submitButton');
    const formCard = document.getElementById('formCard');
    const successCard = document.getElementById('successCard');

    const fields = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        message: document.getElementById('message')
    };

    const errors = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        phone: document.getElementById('phoneError'),
        message: document.getElementById('messageError')
    };

    function validateField(fieldName) {
        const field = fields[fieldName];
        const error = errors[fieldName];
        let isValid = true;
        let errorMessage = '';

        field.classList.remove('error');

        if (!field.value.trim()) {
            isValid = false;
            errorMessage = 'Este campo é obrigatório';
        } else {
            switch(fieldName) {
                case 'name':
                    if (field.value.length < 2) {
                        isValid = false;
                        errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                    }
                    break;
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        isValid = false;
                        errorMessage = 'Email inválido';
                    }
                    break;
                case 'phone':
                    if (field.value.length < 10) {
                        isValid = false;
                        errorMessage = 'Telefone deve ter pelo menos 10 dígitos';
                    }
                    break;
                case 'message':
                    if (field.value.length < 10) {
                        isValid = false;
                        errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
                    }
                    break;
            }
        }

        if (!isValid) {
            field.classList.add('error');
            error.textContent = errorMessage;
        } else {
            error.textContent = '';
        }

        return isValid;
    }

    Object.keys(fields).forEach(fieldName => {
        fields[fieldName].addEventListener('blur', function() {
            validateField(fieldName);
        });

        fields[fieldName].addEventListener('input', function() {
            if (errors[fieldName].textContent) {
                validateField(fieldName);
            }
        });
    });

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        let isFormValid = true;
        Object.keys(fields).forEach(fieldName => {
            if (!validateField(fieldName)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';

        const formData = {
            name: fields.name.value,
            email: fields.email.value,
            phone: fields.phone.value,
            message: fields.message.value
        };

        try {
            const response = await fetch('/api/contacts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Erro ao enviar formulário');
            }

            formCard.classList.add('hidden');
            successCard.classList.remove('hidden');

        } catch (error) {
            console.error('Erro:', error);
            alert('Ocorreu um erro ao enviar o formulário. Tente novamente.');
            submitButton.disabled = false;
            submitButton.textContent = 'Enviar Mensagem';
        }
    });
});
