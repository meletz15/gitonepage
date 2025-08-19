const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.items__sections');

hamburger.addEventListener('click', () => {
  menu.classList.toggle('show');
});