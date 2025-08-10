// Select the menu icon and the navbar
let menu = document.querySelector('#menu-icon'); 
let navbar = document.querySelector('.navbar');

// Toggle navbar and icon on click
menu.onclick = () => {
  menu.classList.toggle('bx-x');
  navbar.classList.toggle('open');
};

// Optional: Close menu when a navbar link is clicked (mobile UX improvement)
let navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('open');
  });
});

// Optional: Add background to header on scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector("header");
  header.classList.toggle("scrolled", window.scrollY > 0);
});
