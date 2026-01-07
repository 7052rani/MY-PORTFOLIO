// Skill Bars Animation
const fills = document.querySelectorAll('.fill');
    
// Intersection Observer to start animation when in view
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const percent = fill.getAttribute('data-percent');
      
      fill.style.width = '0%';
      let count = 0;
      const interval = setInterval(() => {
        if(count >= percent){
          clearInterval(interval);
          fill.textContent = percent + '%';
          fill.style.width = percent + '%'; // Ensure final width is set
        } else {
          count++;
          fill.textContent = count + '%';
          fill.style.width = count + '%';
        }
      }, 15); // Faster animation

      observer.unobserve(fill); // Stop observing once animated
    }
  });
}, observerOptions);

fills.forEach(fill => {
  skillObserver.observe(fill);
});


// Circular Progress Animation
const skillCircles = document.querySelectorAll('.skill-circle');

skillCircles.forEach(circle => {
  const progress = circle.querySelector('.progress');
  const radius = 60; // r="60" in HTML
  const circumference = 2 * Math.PI * radius; // 376.99 (approx)
  progress.style.strokeDasharray = circumference;
  progress.style.strokeDashoffset = circumference;
  
  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const percent = entry.target.getAttribute('data-percent');
        const offset = circumference - (percent / 100) * circumference;
        
        // Animate the circle
        entry.target.querySelector('.progress').style.strokeDashoffset = offset;

        // Animate the text counter
        const percentText = entry.target.querySelector('.percent');
        let count = 0;
        const interval = setInterval(() => {
          if(count >= percent){
            clearInterval(interval);
          } else {
            count++;
            percentText.textContent = count;
          }
        }, 15);
        
        circleObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  circleObserver.observe(circle);
});

// Form Submission Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simple form validation
    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields');
      return;
    }
    
    // In a real application, you would send this data to a server
    // For now, we'll just show a success message
    alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
    
    // Reset form
    contactForm.reset();
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.backgroundColor = 'rgba(46, 48, 51, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
  } else {
    header.style.backgroundColor = 'var(--bg-dark)';
    header.style.backdropFilter = 'none';
  }
});