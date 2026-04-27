// script.js
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('#mobile-menu');
    const navMenu = document.querySelector('#nav-menu');

    menuToggle.addEventListener('click', function() {
        // Alterna a classe 'active' no menu de navegação para mostrá-lo/escondê-lo
        navMenu.classList.toggle('active');

        // Alterna a classe 'is-active' no hambúrguer para animá-lo
        menuToggle.classList.toggle('is-active');
    });

    // Fecha o menu móvel se um link for clicado (opcional, mas recomendado)
    navMenu.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('is-active');
        }
    });
});