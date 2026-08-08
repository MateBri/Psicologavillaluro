tailwind.config = {
    darkMode: "class",
        theme: {
            extend: {
                "colors": {
                    "tertiary-container": "#abacac",
                    "tertiary": "#5d5e5f",
                    "secondary-fixed-dim": "#c8c8b0",
                    "on-tertiary": "#ffffff",
                    "surface": "#fbf9f8",
                    "on-secondary-container": "#636451",
                    "on-secondary-fixed": "#1b1d0e",
                    "surface-container-lowest": "#ffffff",
                    "on-error-container": "#93000a",
                    "primary-container": "#a3b18a",
                    "surface-dim": "#dcd9d9",
                    "outline-variant": "#c6c8bb",
                    "primary": "#566342",
                    "on-tertiary-fixed": "#1a1c1c",
                    "inverse-primary": "#becca3",
                    "secondary": "#5e604d",
                    "error": "#ba1a1a",
                    "on-primary": "#ffffff",
                    "on-secondary-fixed-variant": "#474836",
                    "on-surface-variant": "#45483f",
                    "on-tertiary-fixed-variant": "#454747",
                    "on-error": "#ffffff",
                    "error-container": "#ffdad6",
                    "primary-fixed-dim": "#becca3",
                    "background": "#fbf9f8",
                    "tertiary-fixed": "#e2e2e2",
                    "surface-container": "#f0eded",
                    "secondary-fixed": "#e4e4cc",
                    "surface-variant": "#e4e2e1",
                    "tertiary-fixed-dim": "#c6c6c6",
                    "on-tertiary-container": "#3f4040",
                    "on-surface": "#1b1c1c",
                    "surface-container-high": "#eae8e7",
                    "on-background": "#1b1c1c",
                    "on-primary-fixed": "#141f05",
                    "surface-container-low": "#f6f3f2",
                    "on-primary-container": "#384425",
                    "on-primary-fixed-variant": "#3f4b2c",
                    "inverse-on-surface": "#f3f0f0",
                    "secondary-container": "#e1e1c9",
                    "outline": "#76786e",
                    "on-secondary": "#ffffff",
                    "surface-container-highest": "#e4e2e1",
                    "surface-bright": "#fbf9f8",
                    "primary-fixed": "#dae8be",
                    "surface-tint": "#566342",
                    "inverse-surface": "#303030"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "max-width": "480px",
                        "xs": "4px",
                        "container-padding": "24px",
                        "xl": "64px",
                        "lg": "40px",
                        "sm": "12px",
                        "md": "24px",
                        "base": "8px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Montserrat"],
                        "body-md": ["Plus Jakarta Sans"],
                        "headline-lg": ["Montserrat"],
                        "headline-md": ["Montserrat"],
                        "label-sm": ["Plus Jakarta Sans"],
                        "body-lg": ["Plus Jakarta Sans"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["26px", {"lineHeight": "1.2", "fontWeight": "600"}],
                        "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
                        "headline-lg": ["32px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "600"}],
                        "headline-md": ["20px", {"lineHeight": "1.4", "fontWeight": "500"}],
                        "label-sm": ["12px", {"lineHeight": "1.0", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}]
                    }
                }
            }
        }


function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('nav .nav-link');
    
    navLinks.forEach(link => {
  
        link.classList.remove('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
        link.classList.add('text-on-surface-variant', 'dark:text-on-surface-variant');
    });
}


document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            updateActiveNavLink();
            
        
            this.classList.remove('text-on-surface-variant', 'dark:text-on-surface-variant');
            this.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
        });
    });
    
    
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        
        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
            link.classList.add('text-on-surface-variant', 'dark:text-on-surface-variant');
            
            if (link.getAttribute('href') === '#' + current) {
                link.classList.remove('text-on-surface-variant', 'dark:text-on-surface-variant');
                link.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
            }
        });
    });
    
   
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                
                
                if (sectionId === 'especialidades' || sectionId === 'dirección' || sectionId === 'contacto') {
                    animateSection(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
   
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

function animateSection(section) {
    let elementsToAnimate = [];
    
    if (section.id === 'especialidades') {
        
        elementsToAnimate = section.querySelectorAll('.bg-surface-container');
    } else if (section.id === 'dirección') {
        
        elementsToAnimate = [section.querySelector('.w-full')];
    } else if (section.id === 'contacto') {
      
        elementsToAnimate = section.querySelectorAll('.w-16');
    }
    
  
    elementsToAnimate.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('fade-in-up');
        }, index * 0); 
    });
}


function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('nav .nav-link');
    
    navLinks.forEach(link => {
        
        link.classList.remove('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
        link.classList.add('text-on-surface-variant', 'dark:text-on-surface-variant');
    });
}


document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            updateActiveNavLink();
            
            
            this.classList.remove('text-on-surface-variant', 'dark:text-on-surface-variant');
            this.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
        });
    });
    
    
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        
        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
            link.classList.add('text-on-surface-variant', 'dark:text-on-surface-variant');
            
            if (link.getAttribute('href') === '#' + current) {
                link.classList.remove('text-on-surface-variant', 'dark:text-on-surface-variant');
                link.classList.add('text-primary', 'dark:text-primary-fixed-dim', 'border-b-2', 'border-primary', 'font-semibold');
            }
        });
    });
}); 