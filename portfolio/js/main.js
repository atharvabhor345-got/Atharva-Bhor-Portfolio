// Custom Cursor
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.transform = `translate(${followerX - 14}px, ${followerY - 14}px)`;
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .project-card, .cert-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(2)';
    cursorFollower.style.opacity = '0.2';
    cursorFollower.style.transform += ' scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursorFollower.style.opacity = '0.5';
  });
});

// Navbar active state on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--accent)';
    }
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const animatables = document.querySelectorAll(
  '.skill-category, .project-card, .cert-card, .about-grid, .contact-card, .stat-card'
);

animatables.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
  observer.observe(el);
});

const visibleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      visibleObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

animatables.forEach(el => visibleObserver.observe(el));

// Form submit handler
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '✅ Message Sent!';
  btn.style.background = '#4caf50';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
}

// Smooth reveal nav on page load
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 20px rgba(26,25,22,0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// Add typing effect to hero role
const roleEl = document.querySelector('.hero-role');
if (roleEl) {
  const roles = [
    'Software Engineering Student & <em>Aspiring Developer</em>',
    'Problem Solver & <em>Code Enthusiast</em>',
    'Open Source Contributor & <em>Lifelong Learner</em>'
  ];
  let roleIdx = 0;
  setInterval(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleEl.style.opacity = '0';
    roleEl.style.transform = 'translateY(8px)';
    setTimeout(() => {
      roleEl.innerHTML = roles[roleIdx];
      roleEl.style.transition = 'opacity 0.5s, transform 0.5s';
      roleEl.style.opacity = '1';
      roleEl.style.transform = 'translateY(0)';
    }, 300);
  }, 3500);
}
