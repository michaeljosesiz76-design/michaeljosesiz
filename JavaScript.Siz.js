const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section');
const scrollUpBtn = document.getElementById('scrollUpBtn');
const scrollDownBtn = document.getElementById('scrollDownBtn');

// Smooth scroll to target section when a navigation link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Highlight active navigation link and update Up/Down button visibility on scroll
function handleScroll() {
  const scrollPosition = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  let currentSectionId = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollPosition >= sectionTop) {
      currentSectionId = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active');
    }
  });

  if (scrollPosition > 150) {
    scrollUpBtn.classList.remove('hidden');
  } else {
    scrollUpBtn.classList.add('hidden');
  }

  if (scrollPosition + windowHeight >= documentHeight - 50) {
    scrollDownBtn.classList.add('hidden');
  } else {
    scrollDownBtn.classList.remove('hidden');
  }
}

// Scroll to top
scrollUpBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Scroll to bottom
scrollDownBtn.addEventListener('click', () => {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'smooth'
  });
});

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);
