

"use strict";


const recipes = [
  {
    id: 1,
    name: "Classic Pancakes",
    category: "Breakfast",
    image: "🥞",
    ingredients: ["flour", "milk", "eggs", "butter", "sugar", "baking powder", "salt"],
    instructions:
      "Mix dry ingredients in a bowl. In another bowl, whisk eggs, milk and melted butter. Combine wet and dry until just blended — lumps are fine. Heat a non-stick pan over medium heat, pour ¼ cup batter per pancake. Cook until bubbles form (~2 min), flip and cook 1 more minute. Serve warm with maple syrup."
  },
  {
    id: 2,
    name: "Avocado Toast",
    category: "Breakfast",
    image: "🥑",
    ingredients: ["bread", "avocado", "lemon juice", "chilli flakes", "salt", "pepper", "olive oil"],
    instructions:
      "Toast the bread until golden and crisp. Mash avocado with lemon juice, salt, and pepper. Spread generously onto toast. Drizzle with olive oil and sprinkle chilli flakes. Serve immediately."
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "Lunch",
    image: "🥗",
    ingredients: ["romaine lettuce", "parmesan", "croutons", "caesar dressing", "lemon", "black pepper"],
    instructions:
      "Tear romaine into bite-sized pieces. Drizzle with Caesar dressing and toss to coat. Add croutons and shaved parmesan. Finish with a squeeze of lemon and freshly ground black pepper."
  },
  {
    id: 4,
    name: "Grilled Chicken Wrap",
    category: "Lunch",
    image: "🌯",
    ingredients: ["chicken breast", "tortilla wrap", "lettuce", "tomato", "cucumber", "yoghurt", "garlic", "cumin"],
    instructions:
      "Season chicken with cumin, garlic, salt, and pepper. Grill 6–8 min per side. Slice into strips. Mix yoghurt with minced garlic for the sauce. Layer sauce, chicken, lettuce, tomato, and cucumber on the wrap. Roll tightly and slice in half."
  },
  {
    id: 5,
    name: "Spaghetti Bolognese",
    category: "Dinner",
    image: "🍝",
    ingredients: ["spaghetti", "minced beef", "tomato sauce", "onion", "garlic", "olive oil", "basil", "parmesan"],
    instructions:
      "Cook spaghetti in salted boiling water until al dente. Fry onion and garlic in olive oil until soft. Add minced beef and brown. Add tomato sauce, basil, salt, and pepper. Simmer 20 minutes. Drain pasta, mix with sauce and top with parmesan."
  },
  {
    id: 6,
    name: "Butter Chicken",
    category: "Dinner",
    image: "🍛",
    ingredients: ["chicken", "butter", "cream", "tomato puree", "onion", "garlic", "ginger", "garam masala", "cumin"],
    instructions:
      "Marinate chicken in yoghurt and spices for 1 hour. Cook in a pan until charred. Melt butter, sauté onion, garlic, ginger. Add tomato puree and spices; simmer 10 min. Add cream and chicken; simmer 15 more minutes. Serve with naan or rice."
  },
  {
    id: 7,
    name: "Chocolate Lava Cake",
    category: "Dessert",
    image: "🍫",
    ingredients: ["dark chocolate", "butter", "eggs", "sugar", "flour", "vanilla extract", "salt"],
    instructions:
      "Preheat oven to 220°C. Melt chocolate and butter. Whisk eggs and sugar until pale; fold in chocolate mixture, flour, vanilla, and salt. Pour into greased ramekins. Bake 10–12 min — edges set, centre wobbly. Rest 1 min, invert. Serve with ice cream."
  },
  {
    id: 8,
    name: "Strawberry Smoothie",
    category: "Breakfast",
    image: "🍓",
    ingredients: ["strawberries", "banana", "yoghurt", "milk", "honey", "ice"],
    instructions:
      "Add frozen strawberries, banana, yoghurt, milk, and honey to a blender. Blend on high until smooth. Adjust consistency with milk. Pour into a tall glass over ice and garnish with a fresh strawberry."
  },
  {
    id: 9,
    name: "Mango Sticky Rice",
    category: "Dessert",
    image: "🥭",
    ingredients: ["glutinous rice", "mango", "coconut milk", "sugar", "salt", "sesame seeds"],
    instructions:
      "Soak glutinous rice overnight; steam 25 min. Heat coconut milk with sugar and salt. Pour sauce over hot rice; let absorb 15 min. Slice fresh mango. Serve rice alongside mango, drizzle remaining sauce, garnish with sesame seeds."
  },
  {
    id: 10,
    name: "Greek Salad",
    category: "Lunch",
    image: "🫒",
    ingredients: ["tomato", "cucumber", "red onion", "feta cheese", "olives", "olive oil", "oregano", "salt"],
    instructions:
      "Chop tomatoes, cucumber, and red onion into chunky pieces. Place in a bowl with olives. Crumble feta on top. Drizzle generously with olive oil. Sprinkle dried oregano and a pinch of salt. Toss gently just before serving."
  }
];



let favouriteIds = JSON.parse(localStorage.getItem("flavourFolio_favs")) || [];


document.addEventListener("DOMContentLoaded", () => {
  buildCategoryFilters();
  renderRecipes(recipes);
  restoreFavourites();
  updateFavBadge();
  attachEventListeners();
});


function buildCategoryFilters() {
  // Derive unique categories from the data
  const categories = [...new Set(recipes.map(r => r.category))];
  const container  = document.getElementById("category-filters");

  categories.forEach(cat => {
    // DOM creation: createElement
    const label = document.createElement("label");
    label.classList.add("filter-chip", "checked"); // checked by default
    label.dataset.cat = cat;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = cat;
    checkbox.checked = true;

    // Listen for toggle
    label.addEventListener("click", () => {
      checkbox.checked = !checkbox.checked;
      label.classList.toggle("checked", checkbox.checked);
      handleFilterChange();
    });

    const span = document.createElement("span");
    span.textContent = cat;

    // DOM creation: appendChild
    label.appendChild(checkbox);
    label.appendChild(span);
    container.appendChild(label); // appendChild
  });
}

/* ----------------------------------------------------------
   5. RENDER RECIPES
   DOM creation: createElement, appendChild
---------------------------------------------------------- */
function renderRecipes(list) {
  const grid = document.getElementById("recipe-results");
  grid.innerHTML = ""; // clear

  if (list.length === 0) {
    const msg = document.createElement("p");
    msg.classList.add("empty-msg");
    // DOM creation: createElement
    const icon = document.createElement("span");
    icon.classList.add("empty-icon");
    icon.textContent = "🔍";
    msg.appendChild(icon); // appendChild
    msg.appendChild(document.createTextNode(" No recipes matched your search. Try a different ingredient!"));
    grid.appendChild(msg);
    return;
  }

  list.forEach(recipe => {
    const card = createRecipeCard(recipe, false);
    grid.appendChild(card); // appendChild
  });
}

/* ----------------------------------------------------------
   6. CREATE RECIPE CARD
   Full DOM construction — createElement, appendChild.
   Uses querySelector (DOM traversal).
---------------------------------------------------------- */
function createRecipeCard(recipe, isFav) {
  // Outer card wrapper (article = semantic HTML)
  const card = document.createElement("article");
  card.classList.add("recipe-card");
  card.dataset.id = recipe.id;

  /* ── Image area ── */
  const imgBox = document.createElement("div");
  imgBox.classList.add("card-img");
  imgBox.textContent = recipe.image;

  /* ── Card body ── */
  const body = document.createElement("div");
  body.classList.add("card-body");

  const name = document.createElement("h3");
  name.textContent = recipe.name;

  const catBadge = document.createElement("span");
  catBadge.classList.add("cat-badge");
  catBadge.textContent = recipe.category;

  const ingTitle = document.createElement("p");
  ingTitle.classList.add("ing-title");
  ingTitle.textContent = "Ingredients";

  // Ingredient pills
  const ingList = document.createElement("ul");
  ingList.classList.add("ing-list");
  recipe.ingredients.forEach(ing => {
    const li = document.createElement("li");
    li.textContent = ing;
    ingList.appendChild(li); // appendChild
  });

  /* ── Collapsible instructions (requirement) ── */
  const toggleBtn = document.createElement("button");
  toggleBtn.classList.add("btn-toggle");
  toggleBtn.textContent = "▶  Show Instructions";
  toggleBtn.setAttribute("aria-expanded", "false");

  const instrPanel = document.createElement("div");
  instrPanel.classList.add("instructions-panel");
  instrPanel.textContent = recipe.instructions;

  toggleBtn.addEventListener("click", () => {
    const open = instrPanel.classList.toggle("open");
    toggleBtn.textContent  = open ? "▼  Hide Instructions" : "▶  Show Instructions";
    toggleBtn.setAttribute("aria-expanded", String(open));
  });

  /* ── Action button ── */
  const actionBtn = document.createElement("button");
  actionBtn.classList.add(isFav ? "btn-remove" : "btn-fav");
  actionBtn.textContent = isFav ? "✕  Remove from Favourites" : "♥  Add to Favourites";
  actionBtn.addEventListener("click", () => {
    isFav ? removeFavourite(recipe.id) : addFavourite(recipe.id);
  });

  /* ── Assemble via appendChild ── */
  body.appendChild(name);
  body.appendChild(catBadge);
  body.appendChild(ingTitle);
  body.appendChild(ingList);
  body.appendChild(toggleBtn);
  body.appendChild(instrPanel);
  body.appendChild(actionBtn);

  card.appendChild(imgBox);
  card.appendChild(body);

  return card;
}

/* ----------------------------------------------------------
   7. SEARCH FUNCTIONALITY
   Filters by name/ingredient AND active category chips.
   Error handling: validates empty input.
---------------------------------------------------------- */
function handleSearch() {
  const query   = document.getElementById("search-input").value.trim().toLowerCase();
  const errorEl = document.getElementById("search-error");

  // Validation: prevent empty search
  if (!query) {
    errorEl.textContent = "⚠️  Please enter an ingredient or recipe name first.";
    setTimeout(() => { errorEl.textContent = ""; }, 3000);
    return;
  }
  errorEl.textContent = "";

  const activeCategories = getActiveCategories();

  // Filter logic
  const results = recipes.filter(recipe => {
    if (!activeCategories.includes(recipe.category)) return false;
    const matchName = recipe.name.toLowerCase().includes(query);
    const matchIng  = recipe.ingredients.some(i => i.toLowerCase().includes(query));
    return matchName || matchIng;
  });

  renderRecipes(results);
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
}

/* ----------------------------------------------------------
   8. CATEGORY FILTER CHANGE – re-runs search/filter
---------------------------------------------------------- */
function handleFilterChange() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const activeCategories = getActiveCategories();

  const results = recipes.filter(recipe => {
    if (!activeCategories.includes(recipe.category)) return false;
    if (!query) return true;
    return recipe.name.toLowerCase().includes(query) ||
           recipe.ingredients.some(i => i.toLowerCase().includes(query));
  });

  renderRecipes(results);
}

/* ----------------------------------------------------------
   9. GET ACTIVE CATEGORIES
   DOM traversal: querySelectorAll
---------------------------------------------------------- */
function getActiveCategories() {
  // DOM traversal: querySelectorAll
  const checked = document.querySelectorAll("#category-filters .filter-chip.checked");
  return Array.from(checked).map(chip => chip.dataset.cat);
}

/* ----------------------------------------------------------
   10. ADD TO FAVOURITES
   Validates duplicates. Updates state, localStorage, DOM.
---------------------------------------------------------- */
function addFavourite(id) {
  // Error handling: duplicate check
  if (favouriteIds.includes(id)) {
    showAlert("⚠️  Already in your favourites!");
    return;
  }

  favouriteIds.push(id);
  persistFavourites();
  updateFavBadge();

  const recipe = recipes.find(r => r.id === id);
  appendFavCard(recipe);
  highlightCard(id, "recipe-results");
  showAlert("♥  Added to favourites!");
}

/* ----------------------------------------------------------
   11. REMOVE FROM FAVOURITES
   DOM traversal: parentNode
---------------------------------------------------------- */
function removeFavourite(id) {
  favouriteIds = favouriteIds.filter(fid => fid !== id);
  persistFavourites();
  updateFavBadge();

  const favList = document.getElementById("favorites-list");
  // DOM traversal: querySelector
  const card = favList.querySelector(`[data-id="${id}"]`);
  if (card) {
    card.classList.add("card-exit"); // CSS animation
    setTimeout(() => {
      // DOM traversal: parentNode
      card.parentNode.removeChild(card);
      toggleFavEmpty();
    }, 420);
  }
}

/* ----------------------------------------------------------
   12. APPEND FAVOURITE CARD
---------------------------------------------------------- */
function appendFavCard(recipe) {
  const favList = document.getElementById("favorites-list");
  const card = createRecipeCard(recipe, true);
  card.classList.add("card-enter");
  favList.appendChild(card); // appendChild
  toggleFavEmpty();
}

/* ----------------------------------------------------------
   13. RESTORE FAVOURITES FROM LOCALSTORAGE
   Rebuilds fav cards on page reload.
---------------------------------------------------------- */
function restoreFavourites() {
  favouriteIds.forEach(id => {
    const recipe = recipes.find(r => r.id === id);
    if (recipe) appendFavCard(recipe);
  });
}

/* ----------------------------------------------------------
   14. TOGGLE EMPTY FAVOURITES MESSAGE
---------------------------------------------------------- */
function toggleFavEmpty() {
  const empty = document.getElementById("fav-empty");
  empty.style.display = favouriteIds.length === 0 ? "block" : "none";
}

/* ----------------------------------------------------------
   15. UPDATE NAV BADGE
---------------------------------------------------------- */
function updateFavBadge() {
  const badge = document.getElementById("fav-count");
  badge.textContent = favouriteIds.length;
  badge.style.display = favouriteIds.length > 0 ? "inline-block" : "none";
}

/* ----------------------------------------------------------
   16. PERSIST FAVOURITES TO LOCALSTORAGE
---------------------------------------------------------- */
function persistFavourites() {
  localStorage.setItem("flavourFolio_favs", JSON.stringify(favouriteIds));
}

/* ----------------------------------------------------------
   17. HIGHLIGHT CARD ON ADD
   DOM traversal: querySelector
---------------------------------------------------------- */
function highlightCard(id, containerId) {
  const container = document.getElementById(containerId);
  // DOM traversal: querySelector
  const card = container.querySelector(`[data-id="${id}"]`);
  if (card) {
    card.classList.add("card-highlight");
    setTimeout(() => card.classList.remove("card-highlight"), 900);
  }
}

/* ----------------------------------------------------------
   18. CUSTOM TOAST NOTIFICATION (non-blocking alert)
---------------------------------------------------------- */
function showAlert(msg) {
  const old = document.querySelector(".custom-alert");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.classList.add("custom-alert");
  toast.textContent = msg;
  document.body.appendChild(toast); // appendChild

  setTimeout(() => {
    toast.classList.add("alert-fade");
    setTimeout(() => toast.remove(), 420);
  }, 2500);
}

/* ----------------------------------------------------------
   19. SECTION NAVIGATION
   Shows/hides sections and updates active nav link.
---------------------------------------------------------- */
function switchSection(sectionId) {
  // Hide all sections
  document.querySelectorAll("main section").forEach(sec => {
    sec.classList.remove("active-section");
  });

  // Show target
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add("active-section");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Update nav active state
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.section === sectionId);
  });
}

/* ----------------------------------------------------------
   20. ATTACH ALL EVENT LISTENERS
---------------------------------------------------------- */
function attachEventListeners() {
  // Search button
  document.getElementById("search-btn").addEventListener("click", handleSearch);

  // Search on Enter key
  document.getElementById("search-input").addEventListener("keydown", e => {
    if (e.key === "Enter") handleSearch();
  });

  // Clear button
  document.getElementById("clear-btn").addEventListener("click", () => {
    document.getElementById("search-input").value = "";
    document.getElementById("search-error").textContent = "";

    // Re-check all category chips
    document.querySelectorAll("#category-filters .filter-chip").forEach(chip => {
      chip.classList.add("checked");
      chip.querySelector("input").checked = true;
    });

    renderRecipes(recipes);
  });

  // Nav links
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      switchSection(link.dataset.section);
    });
  });
}
