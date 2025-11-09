// Dynamic section loading functionality
document.addEventListener('DOMContentLoaded', function() {
  const contentContainer = document.getElementById('content-container');
  const navLinks = document.querySelectorAll('.nav a');
  
  // Section file mapping
  const sectionFiles = {
    'home': 'home-section.html',
    'about': 'about-section.html',
    'contact': 'contact-section.html'
  };
  
  // Load section function
  async function loadSection(sectionId) {
    try {
      const response = await fetch(sectionFiles[sectionId]);
      if (!response.ok) {
        throw new Error(`Failed to load ${sectionId} section`);
      }
      const html = await response.text();
      contentContainer.innerHTML = html;
      
      // Re-initialize event listeners for the new content
      initializeSectionEvents();
      
      // Update active nav link
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        }
      });
    } catch (error) {
      console.error('Error loading section:', error);
      contentContainer.innerHTML = '<div class="main-content"><h1>Error loading content</h1><p>Please try again later.</p></div>';
    }
  }
  
  // Initialize section-specific event listeners
  function initializeSectionEvents() {
    // Add text effects to challenge texts
    const challengeTexts = document.querySelectorAll('.challenge-text');
    challengeTexts.forEach(text => {
      text.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
      });
      
      text.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
      });
    });
    
    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
          alert('Please fill in all required fields.');
          return;
        }
        
        // Simulate form submission
        alert('Thank you for your message! We\'ll get back to you within 24 hours.');
        
        // Reset form
        this.reset();
      });
    }
  }
  
  // Add click effects to navigation
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const sectionId = this.getAttribute('href').substring(1);
      loadSection(sectionId);
      
      // Add click animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
  
  // Load home section by default
  loadSection('home');
});
