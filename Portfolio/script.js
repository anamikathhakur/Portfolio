const moon = document.querySelector('.moon');
const sun = document.querySelector('.sun');
// Toggle mobile menu
function toggleMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenu.classList.toggle('show');
}

// Theme toggle (light/dark)
document.getElementById('themeToggle').addEventListener('click', () => {
  if (document.documentElement.getAttribute('data-theme') === 'dark') {
    document.documentElement.removeAttribute('data-theme');
    moon.style.display = 'none';
    sun.style.display = 'block';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    moon.style.display = 'block';
    sun.style.display = 'none';
  }
});

// Contact form validation
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const nameInput = contactForm.elements['name'];
  const emailInput = contactForm.elements['email'];
  const messageInput = contactForm.elements['message'];

  // Clear old errors
  contactForm.querySelectorAll('.error-message').forEach(el => el.textContent = '');

  let hasError = false;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, 'Name must be at least 3 characters.');
    hasError = true;
  }

  if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, 'Please enter a valid email.');
    hasError = true;
  }

  if (messageInput.value.trim().length < 10) {
    showError(messageInput, 'Message must be at least 10 characters.');
    hasError = true;
  }

  if (!hasError) {
    alert('Message sent successfully!');
    contactForm.reset();
  }
});

function showError(input, message) {
  input.parentElement.querySelector('.error-message').textContent = message;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
 const skillCards = document.querySelectorAll('.skill-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.2 });

  skillCards.forEach(card => {
    observer.observe(card);
  });

  // === On-scroll underline animation ===
// === On-scroll underline animation for multiple headings ===
const headings = document.querySelectorAll('.underline-on-scroll');

window.addEventListener('scroll', () => {
  headings.forEach(heading => {
    const headingTop = heading.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (headingTop < windowHeight - 100) {
      heading.classList.add('active');
    }
  });
});

