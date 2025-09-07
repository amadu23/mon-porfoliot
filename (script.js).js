document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });


    const skillBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            
                const width = entry.target.style.width;
                entry.target.style.width = width; 
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.5 }); 

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
});