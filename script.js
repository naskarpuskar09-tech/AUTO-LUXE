// =====================
//  SMOOTH SCROLL
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// =================
// FIXED FILTER SYSTEM (with search integration)
// =================
const buttons = document.querySelectorAll(".filter-buttons button");
const cards = document.querySelectorAll(".car-card");

// Global search state
let currentSearchTerm = '';

// Create search input (JS-only, matches theme)
const filterSection = document.querySelector('.filter');
const filterButtons = document.querySelector('.filter-buttons');
let searchInput = document.getElementById('bikeSearch');

if (!searchInput && filterButtons) {
  const searchContainer = document.createElement('div');
  searchContainer.className = 'search-input-container';
  searchContainer.innerHTML = `
    <input type="text" id="bikeSearch" class="search-input" placeholder="🔍 Search bikes by name...">
  `;
  filterButtons.parentNode.insertBefore(searchContainer, filterButtons);
  searchInput = document.getElementById('bikeSearch');
}

// Search input handler
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    currentSearchTerm = e.target.value.trim().toLowerCase();
    applyFilters();
  });
}

// Combined filter function (price AND search)
function applyFilters() {
  const activeButton = document.querySelector('.filter-buttons button.active');
  let selectedPrice = 100000; // Default: show all

  if (activeButton) {
    selectedPrice = parseInt(activeButton.dataset.price);
  }

  cards.forEach(card => {
    const cardPrice = parseInt(card.dataset.price);
    const cardName = card.querySelector('h3').innerText.toLowerCase();

    const matchesPrice = (selectedPrice === 100000 || cardPrice <= selectedPrice);
    const matchesSearch = (currentSearchTerm === '' || cardName.includes(currentSearchTerm));

    if (matchesPrice && matchesSearch) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Price button handlers (updated to use combined filter)
buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    applyFilters(); // Uses current search + new price
  });
});

// Initial filter application
applyFilters();

// =====================
//  POPUP MODAL
// =====================
const modal = document.createElement("div");
modal.classList.add("modal");

modal.innerHTML = `
  <div class="modal-content">
    <span class="close-btn">&times;</span>
    <img class="modal-img" src="" alt="">
    <h2 class="modal-title"></h2>
    <p class="modal-price"></p>
    <div class="modal-details"></div>
  </div>
`;

document.body.appendChild(modal);

const modalImg = modal.querySelector(".modal-img");
const modalTitle = modal.querySelector(".modal-title");
const modalPrice = modal.querySelector(".modal-price");
const modalDetails = modal.querySelector(".modal-details");
const closeBtn = modal.querySelector(".close-btn");

// Open modal (works on visible cards)
cards.forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img").src;
    const title = card.querySelector("h3").innerText;
    const price = card.querySelector(".price").innerText;
    const details = card.querySelector(".details").innerHTML;

    modalImg.src = img;
    modalTitle.innerText = title;
    modalPrice.innerText = price;
    modalDetails.innerHTML = details;

    modal.style.display = "flex";
  });
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".car-card").forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});

