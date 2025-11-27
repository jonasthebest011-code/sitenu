document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.getElementById('ctaButton');
    const buttonText = document.getElementById('buttonText');
    const buttonLoader = document.getElementById('buttonLoader');

    ctaButton.addEventListener('click', function() {
        ctaButton.disabled = true;
        buttonText.classList.add('hidden');
        buttonLoader.classList.remove('hidden');

        setTimeout(function() {
            window.location.href = '/formulario.html';
        }, 1000);
    });
});
