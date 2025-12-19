/* =========================================================
   Orugallu — Interactivity & Data
   - Dummy events
   - Search, filter, sort
   - Responsive navbar interactions
   ========================================================= */

// ---------- Utilities ----------
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// ---------- Dummy Data ----------
const events = [
  {
    id: 1,
    name: "Tech Conference 2025",
    location: "Hyderabad",
    category: "Tech",
    date: "2025-02-10",
    time: "10:00 AM",
    price: 1499,
    isFree: false,
    img: "https://picsum.photos/seed/techconf/800/450"
  },
  {
    id: 2,
    name: "Live Music Concert",
    location: "Warangal",
    category: "Music",
    date: "2025-01-22",
    time: "07:30 PM",
    price: 799,
    isFree: false,
    img: "https://picsum.photos/seed/musicwarangal/800/450"
  },
  {
    id: 3,
    name: "Startup Meetup",
    location: "Bangalore",
    category: "Tech",
    date: "2025-01-15",
    time: "06:00 PM",
    price: 0,
    isFree: true,
    img: "https://picsum.photos/seed/startupblr/800/450"
  },
  {
    id: 4,
    name: "Food Festival",
    location: "Hyderabad",
    category: "Food",
    date: "2025-01-28",
    time: "12:00 PM",
    price: 499,
    isFree: false,
    img: "https://picsum.photos/seed/foodhyd/800/450"
  },
  {
    id: 5,
    name: "Cultural Fest",
    location: "Warangal",
    category: "Culture",
    date: "2025-02-02",
    time: "05:00 PM",
    price: 299,
    isFree: false,
    img: "https://picsum.photos/seed/culturewgl/800/450"
  },
  {
    id: 6,
    name: "City Marathon",
    location: "Bangalore",
    category: "Sports",
    date: "2025-01-26",
    time: "06:00 AM",
    price: 999,
    isFree: false,
    img: "https://picsum.photos/seed/marathonblr/800/450"
  },
  {
    id: 7,
    name: "AI Summit 2025",
    location: "Bangalore",
    category: "Tech",
    date: "2025-02-15",
    time: "09:00 AM",
    price: 2499,
    isFree: false,
    img: "https://picsum.photos/seed/aisummit/800/450"
  },
  {
    id: 8,
    name: "Street Food Carnival",
    location: "Warangal",
    category: "Food",
    date: "2025-01-30",
    time: "04:00 PM",
    price: 0,
    isFree: true,
    img: "https://picsum.photos/seed/streetfood/800/450"
  },
  {
    id: 9,
    name: "Classical Dance Night",
    location: "Hyderabad",
    category: "Culture",
    date: "2025-02-05",
    time: "06:30 PM",
    price: 500,
    isFree: false,
    img: "https://picsum.photos/seed/danceclassic/800/450"
  },
  {
    id: 10,
    name: "Cricket Match Screening",
    location: "Bangalore",
    category: "Sports",
    date: "2025-01-20",
    time: "07:00 PM",
    price: 200,
    isFree: false,
    img: "https://picsum.photos/seed/cricketscreening/800/450"
  },
  {
    id: 11,
    name: "Indie Rock Band",
    location: "Hyderabad",
    category: "Music",
    date: "2025-02-12",
    time: "08:00 PM",
    price: 1200,
    isFree: false,
    img: "https://picsum.photos/seed/indierock/800/450"
  }
];

// ---------- Dummy Restaurants Data ----------
const restaurants = [
  {
    id: 1,
    name: "Paradise Biryani",
    location: "Hyderabad",
    cuisine: "Indian",
    priceRange: "₹₹",
    rating: 4.5,
    img: "https://picsum.photos/seed/paradise/800/450"
  },
  {
    id: 2,
    name: "Karachi Bakery",
    location: "Warangal",
    cuisine: "Bakery",
    priceRange: "₹",
    rating: 4.2,
    img: "https://picsum.photos/seed/karachi/800/450"
  },
  {
    id: 3,
    name: "Truffles",
    location: "Bangalore",
    cuisine: "Cafe",
    priceRange: "₹₹₹",
    rating: 4.7,
    img: "https://picsum.photos/seed/truffles/800/450"
  },
  {
    id: 4,
    name: "Minerva Coffee Shop",
    location: "Hyderabad",
    cuisine: "Cafe",
    priceRange: "₹₹",
    rating: 4.3,
    img: "https://picsum.photos/seed/minerva/800/450"
  },
  {
    id: 5,
    name: "Sagar Ratna",
    location: "Warangal",
    cuisine: "South Indian",
    priceRange: "₹₹",
    rating: 4.1,
    img: "https://picsum.photos/seed/sagar/800/450"
  }
];

// ---------- Dummy Grocery Data ----------
const grocery = [
  {
    id: 1,
    name: "BigBasket Fresh",
    location: "Hyderabad",
    category: "Groceries",
    price: 2500,
    deliveryTime: "30-45 mins",
    img: "https://picsum.photos/seed/bigbasket/800/450"
  },
  {
    id: 2,
    name: "D-Mart Daily",
    location: "Warangal",
    category: "Supermarket",
    price: 1800,
    deliveryTime: "45-60 mins",
    img: "https://picsum.photos/seed/dmart/800/450"
  },
  {
    id: 3,
    name: "Swiggy Instamart",
    location: "Bangalore",
    category: "Essentials",
    price: 1200,
    deliveryTime: "20-30 mins",
    img: "https://picsum.photos/seed/instamart/800/450"
  },
  {
    id: 4,
    name: "Fresh & Green",
    location: "Hyderabad",
    category: "Fruits & Vegetables",
    price: 800,
    deliveryTime: "25-35 mins",
    img: "https://picsum.photos/seed/fresh/800/450"
  },
  {
    id: 5,
    name: "Fresh Meat Hub",
    location: "Warangal",
    category: "Meat & Poultry",
    price: 1500,
    deliveryTime: "35-50 mins",
    img: "https://picsum.photos/seed/meat/800/450"
  }
];

// ---------- State ----------
const state = {
  query: "",
  category: "All",
  location: "All",
  date: "",       // ISO string like '2025-01-22'
  priceBand: "All",
  type: "All",    // same as category filter
  sort: "dateAsc",
  section: "events",  // new: tracks which section is active
  // Filter states for each section
  eventFilters: {
    date: "",
    languages: [],
    categories: [],
    moreFilters: [],
    price: ""
  },
  restaurantFilters: {
    distance: "",
    ratings: "",
    cuisines: [],
    priceRange: "",
    openNow: false,
    vegNonVeg: "",
    offers: false
  },
  groceryFilters: {
    categories: []
  }
};

// ---------- DOM refs ----------
const eventsGrid = $("#eventsGrid");
const emptyState = $("#emptyState");
const clearAllBtn = $("#clearAll");
const sortSelect = $("#sortSelect");
const yearEl = $("#year");
const sectionTitle = $("#sectionTitle");

// Section selector buttons
const sectionButtons = $$(".section-btn");

// Filter elements
// Events filters
const eventDateSelect = $("#event-date");
const eventPriceSelect = $("#event-price");
const eventLanguageCheckboxes = $$("#events-filters input[value='english'], #events-filters input[value='hindi'], #events-filters input[value='telugu'], #events-filters input[value='tamil'], #events-filters input[value='kannada']");
const eventCategoryCheckboxes = $$("#events-filters input[value='workshop'], #events-filters input[value='music'], #events-filters input[value='comedy'], #events-filters input[value='exhibitions']");
const eventMoreFilterCheckboxes = $$("#events-filters input[value='outdoor'], #events-filters input[value='kids-allowed'], #events-filters input[value='fund-raising'], #events-filters input[value='kids-activities']");

// Restaurants filters
const restaurantDistanceSelect = $("#restaurant-distance");
const restaurantRatingsSelect = $("#restaurant-ratings");
const restaurantPriceSelect = $("#restaurant-price");
const restaurantOpenNowCheckbox = $("#restaurant-open-now");
const restaurantOffersCheckbox = $("#restaurant-offers");
const restaurantCuisineCheckboxes = $$("#restaurants-filters input[value='north-indian'], #restaurants-filters input[value='chinese'], #restaurants-filters input[value='italian'], #restaurants-filters input[value='fast-food'], #restaurants-filters input[value='biryani']");
const restaurantVegRadios = $$("#restaurants-filters input[name='veg-nonveg']");

// Grocery filters
const groceryCategoryCheckboxes = $$("#grocery-filters input[type='checkbox']");

// Filter buttons
const applyEventsFiltersBtn = $("#apply-events-filters");
const clearEventsFiltersBtn = $("#clear-events-filters");
const applyRestaurantsFiltersBtn = $("#apply-restaurants-filters");
const clearRestaurantsFiltersBtn = $("#clear-restaurants-filters");
const applyGroceryFiltersBtn = $("#apply-grocery-filters");
const clearGroceryFiltersBtn = $("#clear-grocery-filters");

// Navbar and mobile
const searchForm = $("#searchForm");
const searchInput = $("#searchInput");
const locationSearchForm = $("#locationSearchForm");
const locationInput = $("#locationInput");
const hamburger = $("#hamburger");
const mobilePanel = $("#mobilePanel");
const mobileSearch = $("#mobileSearch");
const mobileLocation = $("#mobileLocation");
const toggleFilters = $("#toggleFilters");

// Modal elements
const loginModal = $("#loginModal");
const loginForm = $("#loginForm");
const loginEmail = $("#loginEmail");
const loginPassword = $("#loginPassword");
const loginClose = $("#loginClose");
const loginCancel = $("#loginCancel");
const loginBackdrop = $("#loginBackdrop");

const signupModal = $("#signupModal");
const signupForm = $("#signupForm");
const signupName = $("#signupName");
const signupEmail = $("#signupEmail");
const signupPassword = $("#signupPassword");
const signupConfirmPassword = $("#signupConfirmPassword");
const signupClose = $("#signupClose");
const signupCancel = $("#signupCancel");
const signupSubmit = $("#signupSubmit");
const signupBackdrop = $("#signupBackdrop");
const passwordRules = $("#passwordRules");
const passwordMatchError = $("#passwordMatchError");

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  yearEl.textContent = new Date().getFullYear();
  render();
});

// ---------- Rendering ----------
function render() {
  // Update section title
  const titles = {
    events: "Featured events",
    restaurants: "Popular restaurants",
    grocery: "Grocery stores"
  };
  sectionTitle.textContent = titles[state.section] || "Featured events";

  // Show/hide filters
  $$('.filters').forEach(f => f.classList.remove('active'));
  $(`#${state.section}-filters`).classList.add('active');

  const data = computeList();
  eventsGrid.innerHTML = "";

  if (data.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  const frag = document.createDocumentFragment();

  data.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("aria-label", item.name);

    let cardContent = "";

    if (state.section === "events") {
      cardContent = `
        <div class="card-cover">
          <img src="${item.img}" alt="${item.name} image" loading="lazy"/>
          <span class="chip">${item.category}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.name}</h3>
          <div class="meta">
            <div class="meta-row">
              <span>📅 ${formatDate(item.date)} • ${item.time}</span>
            </div>
            <div class="meta-row">
              <span>📍 ${item.location}</span>
            </div>
          </div>
          <div class="card-actions">
            <span class="price">${item.isFree ? "Free" : `₹${item.price.toLocaleString("en-IN")}`}</span>
            <button class="btn btn-primary" data-id="${item.id}">Book now</button>
          </div>
        </div>
      `;
    } else if (state.section === "restaurants") {
      cardContent = `
        <div class="card-cover">
          <img src="${item.img}" alt="${item.name} image" loading="lazy"/>
          <span class="chip">${item.cuisine}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.name}</h3>
          <div class="meta">
            <div class="meta-row">
              <span>📍 ${item.location}</span>
            </div>
            <div class="meta-row">
              <span>⭐ ${item.rating} • ${item.priceRange}</span>
            </div>
          </div>
          <div class="card-actions">
            <span class="price">${item.priceRange}</span>
            <button class="btn btn-primary" data-id="${item.id}">Order now</button>
          </div>
        </div>
      `;
    } else if (state.section === "grocery") {
      cardContent = `
        <div class="card-cover">
          <img src="${item.img}" alt="${item.name} image" loading="lazy"/>
          <span class="chip">${item.category}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.name}</h3>
          <div class="meta">
            <div class="meta-row">
              <span>📍 ${item.location}</span>
            </div>
            <div class="meta-row">
              <span>🚚 ${item.deliveryTime}</span>
            </div>
          </div>
          <div class="card-actions">
            <span class="price">₹${item.price.toLocaleString("en-IN")}</span>
            <button class="btn btn-primary" data-id="${item.id}">Shop now</button>
          </div>
        </div>
      `;
    }

    card.innerHTML = cardContent;
    frag.appendChild(card);
  });

  eventsGrid.appendChild(frag);

  // bind card buttons
  $$(".card .btn.btn-primary", eventsGrid).forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = Number(e.currentTarget.dataset.id);
      let item;
      if (state.section === "events") {
        item = events.find(x => x.id === id);
        if (item) {
          alert(`Booking initiated for "${item.name}" in ${item.location} on ${formatDate(item.date)} at ${item.time}.`);
        }
      } else if (state.section === "restaurants") {
        item = restaurants.find(x => x.id === id);
        if (item) {
          alert(`Order initiated from "${item.name}" in ${item.location}. Cuisine: ${item.cuisine}.`);
        }
      } else if (state.section === "grocery") {
        item = grocery.find(x => x.id === id);
        if (item) {
          alert(`Shopping initiated from "${item.name}" in ${item.location}. Delivery: ${item.deliveryTime}.`);
        }
      }
    });
  });
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

// ---------- Filtering, Searching, Sorting ----------
function computeList() {
  let out = [];

  // Get data based on section
  if (state.section === "events") {
    out = [...events];
  } else if (state.section === "restaurants") {
    out = [...restaurants];
  } else if (state.section === "grocery") {
    out = [...grocery];
  }

  // Search across name and location
  if (state.query.trim()) {
    const q = state.query.trim().toLowerCase();
    out = out.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q)
    );
  }

  // Apply section-specific filters
  if (state.section === "events") {
    // Date filter
    if (state.eventFilters.date) {
      const today = new Date();
      const filterDate = new Date();
      
      switch (state.eventFilters.date) {
        case "today":
          filterDate.setDate(today.getDate());
          break;
        case "week":
          filterDate.setDate(today.getDate() + 7);
          break;
        case "month":
          filterDate.setMonth(today.getMonth() + 1);
          break;
      }
      
      if (state.eventFilters.date === "today") {
        out = out.filter(ev => ev.date === today.toISOString().split('T')[0]);
      } else if (state.eventFilters.date === "week") {
        const weekFromNow = new Date();
        weekFromNow.setDate(today.getDate() + 7);
        out = out.filter(ev => new Date(ev.date) <= weekFromNow);
      } else if (state.eventFilters.date === "month") {
        const monthFromNow = new Date();
        monthFromNow.setMonth(today.getMonth() + 1);
        out = out.filter(ev => new Date(ev.date) <= monthFromNow);
      }
    }

    // Language filter (assuming events have a language property, but dummy data doesn't)
    // For now, skip or add language property to events data

    // Categories filter
    if (state.eventFilters.categories.length > 0) {
      out = out.filter(ev => {
        // Map event categories to filter values
        const categoryMap = {
          "Tech": "workshop",
          "Music": "music",
          "Food": "exhibitions",
          "Culture": "comedy",
          "Sports": "exhibitions"
        };
        const mappedCategory = categoryMap[ev.category] || ev.category.toLowerCase();
        return state.eventFilters.categories.some(cat => 
          cat === mappedCategory || 
          (cat === "workshop" && ev.category === "Tech") ||
          (cat === "music" && ev.category === "Music") ||
          (cat === "comedy" && ev.category === "Culture") ||
          (cat === "exhibitions" && (ev.category === "Food" || ev.category === "Sports"))
        );
      });
    }

    // More filters (outdoor, kids-allowed, etc.) - dummy data doesn't have these properties
    // Would need to add these properties to events data

    // Price filter
    if (state.eventFilters.price) {
      switch (state.eventFilters.price) {
        case "free":
          out = out.filter(ev => ev.isFree);
          break;
        case "0-500":
          out = out.filter(ev => ev.price >= 0 && ev.price <= 500);
          break;
        case "500-1000":
          out = out.filter(ev => ev.price > 500 && ev.price <= 1000);
          break;
        case "1000+":
          out = out.filter(ev => ev.price > 1000);
          break;
      }
    }

    // Sort
    const byDate = (a, b) => new Date(a.date) - new Date(b.date);
    const byDateDesc = (a, b) => new Date(b.date) - new Date(a.date);
    const byPrice = (a, b) => (a.isFree ? 0 : a.price) - (b.isFree ? 0 : b.price);
    const byPriceDesc = (a, b) => (b.isFree ? 0 : b.price) - (a.isFree ? 0 : a.price);

    switch (state.sort) {
      case "dateAsc": out.sort(byDate); break;
      case "dateDesc": out.sort(byDateDesc); break;
      case "priceAsc": out.sort(byPrice); break;
      case "priceDesc": out.sort(byPriceDesc); break;
    }
  } else if (state.section === "restaurants") {
    // Distance filter (dummy data doesn't have distance, skip)
    
    // Ratings filter
    if (state.restaurantFilters.ratings) {
      const minRating = parseFloat(state.restaurantFilters.ratings);
      out = out.filter(res => res.rating >= minRating);
    }

    // Cuisine filter
    if (state.restaurantFilters.cuisines.length > 0) {
      out = out.filter(res => {
        // Map restaurant cuisine to filter values
        const cuisineMap = {
          "Indian": "north-indian",
          "Bakery": "fast-food",
          "Cafe": "italian",
          "South Indian": "biryani"
        };
        const mappedCuisine = cuisineMap[res.cuisine] || res.cuisine.toLowerCase().replace(' ', '-');
        return state.restaurantFilters.cuisines.some(cuisine => 
          cuisine === mappedCuisine ||
          (cuisine === "north-indian" && res.cuisine === "Indian") ||
          (cuisine === "fast-food" && res.cuisine === "Bakery") ||
          (cuisine === "italian" && res.cuisine === "Cafe") ||
          (cuisine === "biryani" && res.cuisine === "South Indian")
        );
      });
    }

    // Price range filter
    if (state.restaurantFilters.priceRange) {
      out = out.filter(res => {
        const priceMap = {
          "low": res.priceRange === "₹",
          "medium": res.priceRange === "₹₹",
          "high": res.priceRange === "₹₹₹"
        };
        return priceMap[state.restaurantFilters.priceRange];
      });
    }

    // Open now and offers filters (dummy data doesn't have these properties, skip)

    // Veg/Non-veg filter (dummy data doesn't have this property, skip)

    // Sort by rating (default)
    out.sort((a, b) => b.rating - a.rating);
  } else if (state.section === "grocery") {
    // Category filter
    if (state.groceryFilters.categories.length > 0) {
      out = out.filter(item => {
        // Map grocery category to filter values
        const categoryMap = {
          "Groceries": "snacks",
          "Supermarket": "household",
          "Essentials": "beverages",
          "Fruits & Vegetables": "fruits-vegetables",
          "Meat & Poultry": "personal-care"
        };
        const mappedCategory = categoryMap[item.category] || item.category.toLowerCase().replace(' ', '-').replace('&', '');
        return state.groceryFilters.categories.some(cat => 
          cat === mappedCategory ||
          (cat === "snacks" && item.category === "Groceries") ||
          (cat === "household" && item.category === "Supermarket") ||
          (cat === "beverages" && item.category === "Essentials") ||
          (cat === "fruits-vegetables" && item.category === "Fruits & Vegetables") ||
          (cat === "personal-care" && item.category === "Meat & Poultry")
        );
      });
    }

    // Sort by price (default)
    out.sort((a, b) => a.price - b.price);
  }

  return out;
}

// ---------- Filter Functions ----------
// Events filters
function applyEventFilters() {
  state.eventFilters.date = eventDateSelect.value;
  state.eventFilters.languages = Array.from(eventLanguageCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  state.eventFilters.categories = Array.from(eventCategoryCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  state.eventFilters.moreFilters = Array.from(eventMoreFilterCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  state.eventFilters.price = eventPriceSelect.value;
}

function clearEventFilters() {
  eventDateSelect.value = "";
  eventLanguageCheckboxes.forEach(cb => cb.checked = false);
  eventCategoryCheckboxes.forEach(cb => cb.checked = false);
  eventMoreFilterCheckboxes.forEach(cb => cb.checked = false);
  eventPriceSelect.value = "";
  
  state.eventFilters.date = "";
  state.eventFilters.languages = [];
  state.eventFilters.categories = [];
  state.eventFilters.moreFilters = [];
  state.eventFilters.price = "";
}

// Restaurants filters
function applyRestaurantFilters() {
  state.restaurantFilters.distance = restaurantDistanceSelect.value;
  state.restaurantFilters.ratings = restaurantRatingsSelect.value;
  state.restaurantFilters.cuisines = Array.from(restaurantCuisineCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  state.restaurantFilters.priceRange = restaurantPriceSelect.value;
  state.restaurantFilters.openNow = restaurantOpenNowCheckbox.checked;
  state.restaurantFilters.vegNonVeg = Array.from(restaurantVegRadios)
    .find(radio => radio.checked)?.value || "";
  state.restaurantFilters.offers = restaurantOffersCheckbox.checked;
}

function clearRestaurantFilters() {
  restaurantDistanceSelect.value = "";
  restaurantRatingsSelect.value = "";
  restaurantCuisineCheckboxes.forEach(cb => cb.checked = false);
  restaurantPriceSelect.value = "";
  restaurantOpenNowCheckbox.checked = false;
  restaurantVegRadios.forEach(radio => radio.checked = false);
  restaurantOffersCheckbox.checked = false;
  
  state.restaurantFilters.distance = "";
  state.restaurantFilters.ratings = "";
  state.restaurantFilters.cuisines = [];
  state.restaurantFilters.priceRange = "";
  state.restaurantFilters.openNow = false;
  state.restaurantFilters.vegNonVeg = "";
  state.restaurantFilters.offers = false;
}

// Grocery filters
function applyGroceryFilters() {
  state.groceryFilters.categories = Array.from(groceryCategoryCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);
}

function clearGroceryFilters() {
  groceryCategoryCheckboxes.forEach(cb => cb.checked = false);
  state.groceryFilters.categories = [];
}

// ---------- Event bindings ----------
// Section selector buttons
sectionButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Update active button styling
    sectionButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Update state and render
    state.section = btn.dataset.section;
    render();
  });
});

// Search (desktop)
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = searchInput.value;
  render();
});

// Location search
locationSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.location = locationInput.value || "All";
  render();
});

// Mobile hamburger
hamburger.addEventListener("click", () => {
  const open = mobilePanel.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(open));
});

// Toggle filters sidebar
toggleFilters.addEventListener("click", () => {
  const filtersSidebar = $(".filters-sidebar");
  filtersSidebar.classList.toggle("open");
});

// Mobile controls
mobileSearch.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

mobileLocation.addEventListener("input", (e) => {
  state.location = e.target.value || "All";
  render();
});

// Sort
sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

// Clear all
clearAllBtn.addEventListener("click", () => {
  // Clear everything including search and category
  sortSelect.value = "dateAsc";
  searchInput.value = "";
  locationInput.value = "";
  mobileSearch.value = "";
  mobileLocation.value = "";
  state.query = "";
  state.category = "All";
  state.location = "All";
  state.date = "";
  state.priceBand = "All";
  state.type = "All";
  state.sort = "dateAsc";
  // Clear filter states
  clearEventFilters();
  clearRestaurantFilters();
  clearGroceryFilters();
  render();
});

// Filter button event listeners
// Events filters
applyEventsFiltersBtn.addEventListener("click", () => {
  applyEventFilters();
  render();
});

clearEventsFiltersBtn.addEventListener("click", () => {
  clearEventFilters();
  render();
});

// Restaurants filters
applyRestaurantsFiltersBtn.addEventListener("click", () => {
  applyRestaurantFilters();
  render();
});

clearRestaurantsFiltersBtn.addEventListener("click", () => {
  clearRestaurantFilters();
  render();
});

// Grocery filters
applyGroceryFiltersBtn.addEventListener("click", () => {
  applyGroceryFilters();
  render();
});

clearGroceryFiltersBtn.addEventListener("click", () => {
  clearGroceryFilters();
  render();
});

// ---------- Modal functionality ----------
// Login modal
const showLoginModal = () => {
  loginModal.setAttribute("aria-hidden", "false");
  loginEmail.focus();
};

const hideLoginModal = () => {
  loginModal.setAttribute("aria-hidden", "true");
  loginForm.reset();
};

// Signup modal
const showSignupModal = () => {
  signupModal.setAttribute("aria-hidden", "false");
  signupName.focus();
};

const hideSignupModal = () => {
  signupModal.setAttribute("aria-hidden", "true");
  signupForm.reset();
  resetPasswordValidation();
};

// Password validation
const validatePassword = (password) => {
  const rules = {
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password)
  };

  // Update rule indicators
  $("#rule-uppercase").classList.toggle("valid", rules.uppercase);
  $("#rule-lowercase").classList.toggle("valid", rules.lowercase);
  $("#rule-number").classList.toggle("valid", rules.number);

  return Object.values(rules).every(rule => rule);
};

const resetPasswordValidation = () => {
  $$("#passwordRules li").forEach(li => li.classList.remove("valid"));
  passwordMatchError.style.display = "none";
  signupSubmit.disabled = true;
};

// Modal event listeners
["loginBtn", "mobileLogin"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", showLoginModal);
  }
});

["signupBtn", "mobileSignup"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", showSignupModal);
  }
});

// Modal close buttons
loginClose.addEventListener("click", hideLoginModal);
loginCancel.addEventListener("click", hideLoginModal);
loginBackdrop.addEventListener("click", hideLoginModal);

signupClose.addEventListener("click", hideSignupModal);
signupCancel.addEventListener("click", hideSignupModal);
signupBackdrop.addEventListener("click", hideSignupModal);

// Close modals on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideLoginModal();
    hideSignupModal();
  }
});

// Form submissions
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(loginForm);
  const email = formData.get("email");
  const password = formData.get("password");

  // Demo validation
  if (email && password) {
    alert(`Login successful!\nEmail/Phone: ${email}`);
    hideLoginModal();
  }
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(signupForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword) {
    passwordMatchError.style.display = "block";
    return;
  }

  if (!validatePassword(password)) {
    alert("Please ensure your password meets all requirements.");
    return;
  }

  // Demo validation
  alert(`Sign up successful!\nName: ${name}\nEmail/Phone: ${email}`);
  hideSignupModal();
});

// Password validation on input
signupPassword.addEventListener("input", (e) => {
  const password = e.target.value;
  const isValid = validatePassword(password);
  const confirmPassword = signupConfirmPassword.value;

  // Check password match
  if (confirmPassword) {
    passwordMatchError.style.display = password !== confirmPassword ? "block" : "none";
  }

  // Enable/disable submit button
  signupSubmit.disabled = !(isValid && password === confirmPassword && signupName.value && signupEmail.value);
});

signupConfirmPassword.addEventListener("input", (e) => {
  const password = signupPassword.value;
  const confirmPassword = e.target.value;

  passwordMatchError.style.display = password !== confirmPassword ? "block" : "none";

  const isPasswordValid = validatePassword(password);
  signupSubmit.disabled = !(isPasswordValid && password === confirmPassword && signupName.value && signupEmail.value);
});

// Enable submit when all fields are filled
signupName.addEventListener("input", () => {
  const isPasswordValid = validatePassword(signupPassword.value);
  const passwordsMatch = signupPassword.value === signupConfirmPassword.value;
  signupSubmit.disabled = !(signupName.value && signupEmail.value && isPasswordValid && passwordsMatch);
});

signupEmail.addEventListener("input", () => {
  const isPasswordValid = validatePassword(signupPassword.value);
  const passwordsMatch = signupPassword.value === signupConfirmPassword.value;
  signupSubmit.disabled = !(signupName.value && signupEmail.value && isPasswordValid && passwordsMatch);
});
