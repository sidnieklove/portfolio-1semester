// Åbn/luk mobilmenu
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

menuToggle.addEventListener("click", () => {
  header.classList.toggle("nav-open");
});

// scroll til sektioner
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      header.classList.remove("nav-open");
    }
  });
});
