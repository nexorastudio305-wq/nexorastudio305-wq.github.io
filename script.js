
// NEXORA DIGITAL - JAVASCRIPT

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// MOBILE MENU
if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

  });

  // CLOSE MENU AFTER CLICKING A LINK
  navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    });

  });

}

// CLOSE MENU WHEN CLICKING OUTSIDE
document.addEventListener("click", (event) => {

  if (!menuToggle || !navLinks) return;

  const clickedInside =
    menuToggle.contains(event.target) ||
    navLinks.contains(event.target);

  if (!clickedInside) {

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";

  }

});

// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
