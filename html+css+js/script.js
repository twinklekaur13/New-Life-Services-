document.querySelectorAll('a.nav-link').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});


const elements = document.querySelectorAll(".service-card, .gallery-img, .col-md-6, .col-md-4");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("animate__animated", "animate__fadeInUp");
    }
  });
});
elements.forEach(el => observer.observe(el));

// Shrinking header on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".custom-header");
  if (window.scrollY > 60) {
    header.classList.add("shrink");
  } else {
    header.classList.remove("shrink");
  }
});

