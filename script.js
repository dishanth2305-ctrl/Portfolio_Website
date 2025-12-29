/* ==========================================
   PORTFOLIO WEBSITE JAVASCRIPT
   Author: Dishanth S
   Description: Interactive functionality for the portfolio
   ========================================== */

// ========== WAIT FOR DOM TO LOAD ==========
// This ensures all HTML elements are available before we try to use them
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== THEME TOGGLE (Dark/Light Mode) ==========
    // Get the theme toggle button from the HTML
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check if user has a saved theme preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // If user previously selected dark mode, apply it
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Add click event listener to the theme toggle button
    themeToggle.addEventListener('click', function() {
        // Check current theme
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        // Toggle between light and dark
        if (currentTheme === 'dark') {
            // Switch to light mode
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            // Switch to dark mode
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });
    
    
    // ========== MOBILE NAVIGATION MENU ==========
    // Get hamburger button and navigation menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    // Toggle mobile menu when hamburger is clicked
    hamburger.addEventListener('click', function() {
        // Toggle 'active' class on both hamburger and menu
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    
    // ========== SMOOTH SCROLL FOR NAVIGATION ==========
    // This adds smooth scrolling when clicking navigation links
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            // Prevent default anchor behavior
            e.preventDefault();
            
            // Get the target section ID from the href attribute
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Scroll to the target section smoothly
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    
    // ========== SKILL PROGRESS BAR ANIMATION ==========
    // Animate skill bars when they come into view
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Function to animate skill bars
    function animateSkillBars() {
        skillBars.forEach(function(bar) {
            if (isInViewport(bar) && !bar.classList.contains('animated')) {
                // Get the progress value from data attribute
                const progress = bar.getAttribute('data-progress');
                // Set the width to animate the bar
                bar.style.width = progress + '%';
                // Mark as animated so it doesn't repeat
                bar.classList.add('animated');
            }
        });
    }
    
    // Run animation check on scroll and on page load
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Run once on page load
    
    
    // ========== CONTACT FORM VALIDATION ==========
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    
    // Form input elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Error message elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');
    
    // Validation functions
    function validateName() {
        const name = nameInput.value.trim();
        if (name === '') {
            showError(nameError, 'Please enter your name');
            return false;
        } else if (name.length < 2) {
            showError(nameError, 'Name must be at least 2 characters');
            return false;
        }
        hideError(nameError);
        return true;
    }
    
    function validateEmail() {
        const email = emailInput.value.trim();
        // Simple email regex pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email === '') {
            showError(emailError, 'Please enter your email');
            return false;
        } else if (!emailPattern.test(email)) {
            showError(emailError, 'Please enter a valid email address');
            return false;
        }
        hideError(emailError);
        return true;
    }
    
    function validateSubject() {
        const subject = subjectInput.value.trim();
        if (subject === '') {
            showError(subjectError, 'Please enter a subject');
            return false;
        } else if (subject.length < 3) {
            showError(subjectError, 'Subject must be at least 3 characters');
            return false;
        }
        hideError(subjectError);
        return true;
    }
    
    function validateMessage() {
        const message = messageInput.value.trim();
        if (message === '') {
            showError(messageError, 'Please enter your message');
            return false;
        } else if (message.length < 10) {
            showError(messageError, 'Message must be at least 10 characters');
            return false;
        }
        hideError(messageError);
        return true;
    }
    
    // Helper functions to show/hide error messages
    function showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }
    
    function hideError(element) {
        element.style.display = 'none';
    }
    
    // Real-time validation on input
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);
    
    // Form submission handler
    contactForm.addEventListener('submit', function(e) {
        // Prevent the form from actually submitting (since we don't have a backend)
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();
        
        // If all validations pass
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Show success message
            formSuccess.style.display = 'block';
            
            // Reset the form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                formSuccess.style.display = 'none';
            }, 5000);
            
            // Log form data to console (for demonstration)
            console.log('Form submitted successfully!');
            console.log('Name:', nameInput.value);
            console.log('Email:', emailInput.value);
            console.log('Subject:', subjectInput.value);
            console.log('Message:', messageInput.value);
        }
    });
    
    
    // ========== SCROLL ANIMATIONS ==========
    // Add fade-in animation to sections as they come into view
    const sections = document.querySelectorAll('section');
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,           // Use viewport as root
        rootMargin: '0px',    // No margin
        threshold: 0.1        // Trigger when 10% of element is visible
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply initial styles and observe each section
    sections.forEach(function(section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
    
    // Make hero section visible immediately
    const heroSection = document.getElementById('home');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }
    
    
    // ========== NAVBAR SCROLL EFFECT ==========
    // Add shadow to navbar when scrolling
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    
    // ========== CONSOLE MESSAGE ==========
    // Fun message for developers who check the console
    console.log('%c Welcome to Dishanth S Portfolio! ', 
        'background: linear-gradient(135deg, #6c5ce7, #a29bfe); color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
    console.log('Thanks for checking out my code! 🚀');
    
});
