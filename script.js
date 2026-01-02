// MOBILE NAV
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => nav.classList.toggle("open"));

// SLIDES SETUP
const slidesWrapper = document.querySelector(".slides-wrapper");
const slides = Array.from(document.querySelectorAll(".slide"));
let currentSlide = 0;

// ID → Index mapping
const slideIndexById = {};
slides.forEach((slide, i) => slideIndexById[slide.id] = i);

// INDICATOR DOTS
const indicatorsContainer = document.getElementById("slide-indicators");
const indicators = [];

slides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.onclick = () => showSlide(i);
  indicatorsContainer.appendChild(dot);
  indicators.push(dot);
});

// SHOW SLIDE
function showSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  currentSlide = index;
  slidesWrapper.style.transform = `translateX(${index * -100}vw)`;

  // Remove all classes
  slides.forEach(slide => slide.classList.remove("active", "prev", "next"));

  // Set new states
  slides[index].classList.add("active");
  slides[(index - 1 + slides.length) % slides.length].classList.add("prev");
  slides[(index + 1) % slides.length].classList.add("next");

  // Fade animation
  slides.forEach((slide, i) => {
    slide.querySelectorAll(".fade-in-up").forEach(el => {
      if (i === index) el.classList.add("visible");
      else el.classList.remove("visible");
    });
  });

  // Navbar highlight
  nav.querySelectorAll("a").forEach(a => a.classList.remove("active"));
  nav.querySelector(`a[href="#${slides[index].id}"]`)?.classList.add("active");

  // Dot highlight
  indicators.forEach((d, i) => d.classList.toggle("active", i === index));
}

showSlide(0);

// NEXT / PREV
document.getElementById("prev-slide").onclick = () => showSlide(currentSlide - 1);
document.getElementById("next-slide").onclick = () => showSlide(currentSlide + 1);

// NAV LINKS
nav.querySelectorAll("a").forEach(a => {
  a.onclick = e => {
    e.preventDefault();
    showSlide(slideIndexById[a.getAttribute("href").replace("#", "")]);
    nav.classList.remove("open");
  };
});

// BUTTONS INSIDE
document.querySelectorAll(".slide-link").forEach(btn => {
  btn.onclick = () => {
    const id = btn.dataset.target.replace("#","");
    showSlide(slideIndexById[id]);
  };
});

// KEYBOARD CONTROLS
window.onkeydown = e => {
  if (e.key === "ArrowRight") showSlide(currentSlide + 1);
  if (e.key === "ArrowLeft") showSlide(currentSlide - 1);
};

// SWIPE CONTROL
let startX = 0;
document.addEventListener("touchstart", e => startX = e.touches[0].clientX);
document.addEventListener("touchend", e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (diff < -50) showSlide(currentSlide + 1);
  if (diff > 50) showSlide(currentSlide - 1);
});

// YEAR
document.getElementById("year").textContent = new Date().getFullYear();