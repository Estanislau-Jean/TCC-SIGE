document.addEventListener('DOMContentLoaded', () => {
    
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.mobile-bottom-nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if(currentPage === linkPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

   
}); 