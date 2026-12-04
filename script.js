
// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// DESTINATION SEARCH AND FILTER
const searchInput = document.getElementById("destinationSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(
  "#destinationGrid .destination-card"
);
const noResults = document.getElementById("noResults");

let activeFilter = "all";

function filterDestinations() {
  if (!destinationCards.length) return;

  const searchText = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  destinationCards.forEach(card => {
    const matchesSearch = card.textContent.toLowerCase().includes(searchText);
    const matchesFilter =
      activeFilter === "all" ||
      card.dataset.category === activeFilter;

    const visible = matchesSearch && matchesFilter;
    card.style.display = visible ? "block" : "none";

    if (visible) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

if (searchInput) {
  searchInput.addEventListener("input", filterDestinations);
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    activeFilter = button.dataset.filter;
    filterDestinations();
  });
});

// GALLERY LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeButton = document.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-grid img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("show");
  });
});

function closeLightbox() {
  lightbox.classList.remove("show");
  lightboxImage.src = "";
}

if (closeButton) {
  closeButton.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox) {
    closeLightbox();
  }
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailto = `mailto:hello@wanderly.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    document.getElementById("formMessage").textContent =
      "Opening your email application...";

    window.location.href = mailto;
  });
}
