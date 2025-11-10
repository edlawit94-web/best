// myscript.js

// Form validation for contact page
document.addEventListener('DOMContentLoaded', function() {
    // Contact form handling
    const contactForm = document.querySelector('form[name="comment_form"]');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                fullname: document.getElementById('fullname').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Validate form
            if (validateForm(formData)) {
                // Show success message
                alert('Message sent successfully! I\'ll get back to you soon.');
                
                // Reset form
                contactForm.reset();
            }
        });
    }
    
    // Animate skill bars when page loads
    animateSkillBars();
});

// Form validation function
function validateForm(formData) {
    // Check if required fields are filled
    if (!formData.fullname.trim()) {
        alert('Please enter your full name.');
        return false;
    }
    
    if (!formData.email.trim()) {
        alert('Please enter your email address.');
        return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!formData.message.trim()) {
        alert('Please enter your message.');
        return false;
    }
    
    return true;
}

// Animate skill bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        // Animate to the specified width after a short delay
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-in-out';
            bar.style.width = width;
        }, 100);
    });
}
