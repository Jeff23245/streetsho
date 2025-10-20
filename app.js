const slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.toggle("active", idx === i);
  });
}

setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 4000);


const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "Enviando...";
  setTimeout(() => {
    status.textContent = "¡Mensaje enviado con éxito!";
    form.reset();
  }, 1000);
});