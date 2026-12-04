// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

menuToggle.addEventListener("click",()=>{

const open = navLinks.classList.toggle("open");

menuToggle.textContent = open ? "✕" : "☰";

menuToggle.setAttribute("aria-expanded",open);

});

}


// DARK MODE

const themeToggle = document.getElementById("themeToggle");

if(localStorage.getItem("wanderly-theme")==="dark"){
document.body.classList.add("dark-mode");
}

function updateTheme(){

if(themeToggle){

themeToggle.textContent =
document.body.classList.contains("dark-mode") ? "☀️" : "🌙";

}

}

updateTheme();

if(themeToggle){

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

localStorage.setItem(
"wanderly-theme",
document.body.classList.contains("dark-mode") ? "dark" : "light"
);

updateTheme();

});

}


// WISHLIST

let wishlist = JSON.parse(
localStorage.getItem("wanderly-wishlist") || "[]"
);

const destinationCards = document.querySelectorAll(
"#destinationGrid .destination-card"
);

function updateWishlist(){

destinationCards.forEach(card=>{

const name = card.dataset.name;

let button = card.querySelector(".wishlist-btn");

if(!button){

button = document.createElement("button");

button.className = "wishlist-btn";

card.appendChild(button);

}

const saved = wishlist.includes(name);

button.textContent = saved ? "♥" : "♡";

button.classList.toggle("saved",saved);

button.setAttribute(
"aria-label",
saved ? "Remove from wishlist" : "Add to wishlist"
);

button.onclick = event=>{

event.preventDefault();
event.stopPropagation();

if(wishlist.includes(name)){

wishlist = wishlist.filter(item=>item!==name);

}else{

wishlist.push(name);

}

localStorage.setItem(
"wanderly-wishlist",
JSON.stringify(wishlist)
);

updateWishlist();
filterDestinations();

};

});

const count = document.getElementById("wishlistCount");

if(count) count.textContent = wishlist.length;

}

updateWishlist();


// SEARCH AND FILTERS

const searchInput = document.getElementById("destinationSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const noResults = document.getElementById("noResults");

let activeFilter = "all";

function filterDestinations(){

let count = 0;

const search = searchInput ? searchInput.value.toLowerCase().trim() : "";

destinationCards.forEach(card=>{

const name = card.dataset.name.toLowerCase();

const country = card.dataset.country.toLowerCase();

const searchMatch =
name.includes(search) || country.includes(search);

let filterMatch = true;

if(activeFilter==="wishlist"){

filterMatch = wishlist.includes(card.dataset.name);

}else if(activeFilter!=="all"){

filterMatch = card.dataset.category===activeFilter;

}

const visible = searchMatch && filterMatch;

card.style.display = visible ? "block" : "none";

if(visible) count++;

});

if(noResults){

noResults.hidden = count>0;

noResults.textContent =
activeFilter==="wishlist"
? "Your wishlist is empty. Save your favourite destinations!"
: "No destinations found. Try another search.";

}

}

if(searchInput){

searchInput.addEventListener("input",filterDestinations);

}

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

activeFilter = button.dataset.filter;

filterDestinations();

});

});


// GALLERY LIGHTBOX

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeButton = document.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-grid img").forEach(img=>{

img.addEventListener("click",()=>{

if(!lightbox || !lightboxImage) return;

lightboxImage.src = img.src;

lightboxImage.alt = img.alt;

lightbox.classList.add("show");

});

});

function closeLightbox(){

if(lightbox){

lightbox.classList.remove("show");

lightboxImage.src = "";

}

}

if(closeButton){

closeButton.addEventListener("click",closeLightbox);

}

if(lightbox){

lightbox.addEventListener("click",event=>{

if(event.target===lightbox) closeLightbox();

});

}

document.addEventListener("keydown",event=>{

if(event.key==="Escape") closeLightbox();

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",event=>{

event.preventDefault();

const name = document.getElementById("name").value.trim();

const email = document.getElementById("email").value.trim();

const subject = document.getElementById("subject").value.trim();

const message = document.getElementById("message").value.trim();

const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

const mailto =
`mailto:your-email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

document.getElementById("formMessage").textContent =
"Opening your email application...";

window.location.href = mailto;

});

}
