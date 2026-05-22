const toggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

if (toggle && navbar) {
  toggle.addEventListener('click', function () {
    navbar.classList.toggle('hidden');
  });
}