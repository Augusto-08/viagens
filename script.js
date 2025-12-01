// Modo claro/escuro
const btnHome = document.getElementById("btn-home");
const btnClaro = document.getElementById("btn-claro");
const btnEscuro = document.getElementById("btn-escuro");

btnHome.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

btnClaro.addEventListener("click", () => {
  document.body.classList.remove("dark-mode");
});

btnEscuro.addEventListener("click", () => {
  document.body.classList.add("dark-mode");
});
// Carrossel
const slides = document.querySelectorAll(".slide");
const radios = document.querySelectorAll(".radio-buttons input");
const sliderTitle = document.getElementById("slider-title");
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");

const nomes = ["Caribe", "Austrália", "Itália", "Brasil", "Alemanha"];

let currentIndex = 0;

// posiciona todos os slides
function updateSlides() {
  slides.forEach((slide, idx) => {
    slide.style.transform = `translateX(${(idx - currentIndex) * 100}%)`;
  });
  radios[currentIndex].checked = true;
  sliderTitle.textContent = nomes[currentIndex];
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlides();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlides();
}

btnRight.addEventListener("click", nextSlide);
btnLeft.addEventListener("click", prevSlide);

radios.forEach((rb, idx) => {
  rb.addEventListener("click", () => {
    currentIndex = idx;
    updateSlides();
  });
});

// inicializa
updateSlides();
