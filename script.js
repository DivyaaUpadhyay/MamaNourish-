const nutrients = [
  { id: "calories", name: "Calories", group: "macro" },
  { id: "protein", name: "Protein", group: "macro", pregnancy: true },
  { id: "carbohydrates", name: "Carbohydrates", group: "macro" },
  { id: "fat", name: "Healthy fat", group: "macro" },
  { id: "fiber", name: "Fiber", group: "macro", pregnancy: true },
  { id: "water", name: "Water", group: "macro" },
  { id: "omega3", name: "Omega-3 fatty acids", group: "macro", pregnancy: true },
  { id: "vitaminA", name: "Vitamin A", group: "vitamin", pregnancy: true },
  { id: "vitaminB1", name: "Vitamin B1 (Thiamin)", group: "vitamin" },
  { id: "vitaminB2", name: "Vitamin B2 (Riboflavin)", group: "vitamin" },
  { id: "vitaminB3", name: "Vitamin B3 (Niacin)", group: "vitamin" },
  { id: "vitaminB5", name: "Vitamin B5 (Pantothenic acid)", group: "vitamin" },
  { id: "vitaminB6", name: "Vitamin B6", group: "vitamin", pregnancy: true },
  { id: "vitaminB7", name: "Vitamin B7 (Biotin)", group: "vitamin" },
  { id: "folate", name: "Vitamin B9 (Folate)", group: "vitamin", pregnancy: true },
  { id: "vitaminB12", name: "Vitamin B12", group: "vitamin", pregnancy: true },
  { id: "vitaminC", name: "Vitamin C", group: "vitamin", pregnancy: true },
  { id: "vitaminD", name: "Vitamin D", group: "vitamin", pregnancy: true },
  { id: "vitaminE", name: "Vitamin E", group: "vitamin" },
  { id: "vitaminK", name: "Vitamin K", group: "vitamin" },
  { id: "iron", name: "Iron", group: "mineral", pregnancy: true },
  { id: "calcium", name: "Calcium", group: "mineral", pregnancy: true },
  { id: "zinc", name: "Zinc", group: "mineral", pregnancy: true },
  { id: "iodine", name: "Iodine", group: "mineral", pregnancy: true },
  { id: "magnesium", name: "Magnesium", group: "mineral", pregnancy: true },
  { id: "potassium", name: "Potassium", group: "mineral" },
  { id: "sodium", name: "Sodium", group: "mineral" },
  { id: "phosphorus", name: "Phosphorus", group: "mineral" },
  { id: "selenium", name: "Selenium", group: "mineral" },
  { id: "copper", name: "Copper", group: "mineral" },
  { id: "manganese", name: "Manganese", group: "mineral" },
  { id: "chromium", name: "Chromium", group: "mineral" },
  { id: "molybdenum", name: "Molybdenum", group: "mineral" },
  { id: "choline", name: "Choline", group: "vitamin", pregnancy: true }
];

const mealLibrary = [
  {
    time: "Breakfast",
    name: "Moong Dal Chilla with Curd and Mint",
    type: "veg",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=700&q=80",
    ingredients: ["moong dal batter", "curd", "mint", "coriander", "grated carrot", "cumin"],
    nutrients: ["protein", "iron", "folate", "calcium", "fiber", "magnesium", "vitaminA"],
    avoid: ["milk"],
    method: ["Soak and blend moong dal into a smooth batter.", "Mix carrot, herbs, cumin, and a little salt.", "Cook thin chillas on a hot pan with minimal oil.", "Serve with curd and mint chutney."]
  },
  {
    time: "Breakfast",
    name: "Egg Bhurji with Multigrain Toast",
    type: "non-veg",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80",
    ingredients: ["eggs", "whole grain bread", "tomato", "onion", "capsicum", "coriander"],
    nutrients: ["protein", "choline", "vitaminB12", "vitaminD", "selenium", "iron", "zinc"],
    avoid: ["egg", "gluten"],
    method: ["Cook onion, tomato, and capsicum until soft.", "Add whisked eggs and stir gently until set.", "Finish with coriander.", "Serve with toasted multigrain bread."]
  },
  {
    time: "Lunch",
    name: "Palak Paneer, Brown Rice, and Cucumber Salad",
    type: "veg",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80",
    ingredients: ["spinach", "paneer", "brown rice", "cucumber", "tomato", "lemon"],
    nutrients: ["iron", "calcium", "protein", "folate", "vitaminK", "magnesium", "carbohydrates"],
    avoid: ["milk"],
    method: ["Blanch spinach and blend with garlic and mild spices.", "Simmer paneer cubes in the spinach sauce.", "Cook brown rice until soft.", "Serve with cucumber salad and lemon."]
  },
  {
    time: "Lunch",
    name: "Chicken Lentil Bowl with Lemon Rice",
    type: "non-veg",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80",
    ingredients: ["chicken", "masoor dal", "rice", "lemon", "carrot", "beans"],
    nutrients: ["protein", "iron", "zinc", "vitaminB12", "vitaminB6", "carbohydrates", "fiber"],
    avoid: [],
    method: ["Pressure cook masoor dal with turmeric.", "Grill or pan-cook chicken until fully cooked.", "Toss rice with lemon and vegetables.", "Serve the bowl warm with dal on the side."]
  },
  {
    time: "Snack",
    name: "Fruit, Peanut, and Seed Yogurt Bowl",
    type: "veg",
    image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=700&q=80",
    ingredients: ["yogurt", "banana", "orange", "peanuts", "pumpkin seeds", "chia seeds"],
    nutrients: ["calcium", "protein", "vitaminC", "potassium", "magnesium", "omega3", "vitaminE"],
    avoid: ["milk", "peanut", "nuts"],
    method: ["Spoon yogurt into a bowl.", "Add sliced banana and orange.", "Top with seeds and crushed peanuts.", "Chill for 10 minutes before serving."]
  },
  {
    time: "Snack",
    name: "Sprouted Chana Chaat",
    type: "veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
    ingredients: ["sprouted black chana", "tomato", "cucumber", "lemon", "coriander", "roasted cumin"],
    nutrients: ["protein", "iron", "folate", "fiber", "vitaminC", "manganese", "copper"],
    avoid: [],
    method: ["Steam sprouts until tender.", "Mix with chopped vegetables.", "Add lemon, coriander, and roasted cumin.", "Serve fresh."]
  },
  {
    time: "Snack",
    name: "Fish Cutlet with Sweet Potato Mash",
    type: "non-veg",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80",
    ingredients: ["low-mercury fish", "sweet potato", "lemon", "coriander", "whole wheat crumbs"],
    nutrients: ["protein", "omega3", "iodine", "vitaminD", "vitaminB12", "selenium", "vitaminA"],
    avoid: ["fish", "seafood", "gluten"],
    method: ["Steam fish and flake it carefully.", "Mix with mashed sweet potato, herbs, and lemon.", "Shape into cutlets and shallow cook until crisp.", "Serve with mint curd or chutney."]
  },
  {
    time: "Dinner",
    name: "Rajma Quinoa Khichdi with Carrot Raita",
    type: "veg",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80",
    ingredients: ["rajma", "quinoa", "curd", "carrot", "tomato", "ginger"],
    nutrients: ["protein", "fiber", "iron", "folate", "magnesium", "phosphorus", "calcium"],
    avoid: ["milk"],
    method: ["Cook soaked rajma until very soft.", "Simmer quinoa with rajma, tomato, and ginger.", "Prepare carrot raita with curd.", "Serve warm and lightly spiced."]
  },
  {
    time: "Dinner",
    name: "Methi Egg Curry with Soft Phulka",
    type: "non-veg",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80",
    ingredients: ["eggs", "methi", "tomato", "onion", "whole wheat flour", "curd"],
    nutrients: ["protein", "choline", "iron", "vitaminB12", "vitaminK", "folate", "selenium"],
    avoid: ["egg", "milk", "gluten"],
    method: ["Boil eggs fully and peel.", "Cook tomato-onion gravy with methi.", "Simmer eggs in the gravy.", "Serve with soft phulka."]
  },
  {
    time: "Dinner",
    name: "Tofu Vegetable Stew with Millet",
    type: "veg",
    image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=700&q=80",
    ingredients: ["tofu", "millet", "beans", "carrot", "peas", "coconut milk"],
    nutrients: ["protein", "calcium", "iron", "manganese", "copper", "carbohydrates", "vitaminB1"],
    avoid: ["soy", "coconut"],
    method: ["Cook millet until fluffy.", "Simmer vegetables in a mild coconut stew.", "Add tofu cubes near the end.", "Serve stew over millet."]
  }
];

const defaultSelected = ["iron", "folate", "calcium", "protein", "vitaminD", "iodine"];
const selectedIds = new Set(defaultSelected);
const trimesterLabels = {
  first: "first trimester",
  second: "second trimester",
  third: "third trimester"
};

const nutrientList = document.querySelector("#nutrientList");
const mealList = document.querySelector("#mealList");
const coverage = document.querySelector("#coverage");
const recipePreview = document.querySelector("#recipePreview");
const resultsTitle = document.querySelector("#resultsTitle");
const matchScore = document.querySelector("#matchScore");
const form = document.querySelector("#planner-form");
const selectPregnancy = document.querySelector("#selectPregnancy");
const clearNutrients = document.querySelector("#clearNutrients");
const toolbar = document.querySelector(".nutrient-toolbar");
const progressText = document.querySelector("#progressText");
const progressPercent = document.querySelector("#progressPercent");
const progressFill = document.querySelector("#progressFill");
const insightPanel = document.querySelector("#insightPanel");
const selectedCount = document.querySelector("#selectedCount");

let currentMeals = [];
let activeMealIndex = 0;

function nutrientName(id) {
  return nutrients.find((nutrient) => nutrient.id === id)?.name || id;
}

function renderNutrients(group = "all") {
  nutrientList.innerHTML = "";
  nutrients
    .filter((nutrient) => group === "all" || nutrient.group === group || (group === "pregnancy" && nutrient.pregnancy))
    .forEach((nutrient) => {
      const label = document.createElement("label");
      label.innerHTML = `
        <input type="checkbox" value="${nutrient.id}" ${selectedIds.has(nutrient.id) ? "checked" : ""}>
        <span>${nutrient.name}</span>
      `;
      nutrientList.appendChild(label);
    });
  updateSelectedCount();
}

function tokenize(value) {
  return value
    .toLowerCase()
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function selectedNutrients() {
  return [...selectedIds];
}

function syncVisibleSelections() {
  nutrientList.querySelectorAll("input").forEach((input) => {
    if (input.checked) {
      selectedIds.add(input.value);
    } else {
      selectedIds.delete(input.value);
    }
  });
  updateSelectedCount();
}

function updateSelectedCount() {
  const count = selectedIds.size;
  selectedCount.textContent = `${count} ${count === 1 ? "deficiency" : "deficiencies"} selected`;
}

function conflictsWithUser(meal, allergies, dislikes) {
  const haystack = [...meal.ingredients, ...meal.avoid, meal.name].join(" ").toLowerCase();
  return [...allergies, ...dislikes].some((item) => haystack.includes(item));
}

function scoreMeal(meal, selected, trimester) {
  const matches = meal.nutrients.filter((nutrient) => selected.includes(nutrient)).length;
  const trimesterBonus = trimester === "first" && meal.nutrients.includes("folate")
    ? 1
    : trimester === "third" && meal.nutrients.includes("iron")
      ? 1
      : trimester === "second" && meal.nutrients.includes("protein")
        ? 1
        : 0;

  return matches * 4 + trimesterBonus;
}

function chooseMeals({ foodType, selected, allergies, dislikes, trimester }) {
  const times = ["Breakfast", "Lunch", "Snack", "Dinner"];
  return times.map((time) => {
    const candidates = mealLibrary
      .filter((meal) => meal.time === time)
      .filter((meal) => foodType === "non-veg" ? true : meal.type === "veg")
      .filter((meal) => !conflictsWithUser(meal, allergies, dislikes))
      .map((meal) => ({ ...meal, score: scoreMeal(meal, selected, trimester) }))
      .sort((a, b) => b.score - a.score);

    return candidates[0] || null;
  }).filter(Boolean);
}

function renderCoverage(meals, selected) {
  const covered = new Set(meals.flatMap((meal) => meal.nutrients).filter((nutrient) => selected.includes(nutrient)));
  const totalTargets = selected.length || 1;
  const allNutrients = new Set(meals.flatMap((meal) => meal.nutrients));

  coverage.innerHTML = `
    <div><strong>${covered.size}/${totalTargets}</strong><span>selected deficiencies covered</span></div>
    <div><strong>${allNutrients.size}</strong><span>total nutrients represented</span></div>
    <div><strong>${meals.length}</strong><span>safe meals generated</span></div>
  `;

  matchScore.textContent = `${covered.size} matches`;
}

function updateProgress(selected, allergies, dislikes) {
  const baseSteps = 3;
  const optionalSteps = Number(selected.length > 0) + Number(allergies.length > 0) + Number(dislikes.length > 0);
  const percent = Math.min(100, Math.round(((baseSteps + optionalSteps) / 6) * 100));

  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressText.textContent = percent === 100 ? "Ready for review" : percent >= 70 ? "Strong profile" : "Profile started";
}

function renderInsights(meals, selected, allergies, dislikes) {
  const covered = new Set(meals.flatMap((meal) => meal.nutrients).filter((nutrient) => selected.includes(nutrient)));
  const missing = selected.filter((nutrient) => !covered.has(nutrient)).slice(0, 4);
  const filterText = [...allergies, ...dislikes].length
    ? `Filtered around: ${[...allergies, ...dislikes].join(", ")}.`
    : "No allergy or dislike filters added yet.";

  insightPanel.innerHTML = `
    <div>
      <strong>${covered.size} selected nutrients matched across the day</strong>
      <span>${missing.length ? `Still needs more recipe data for ${missing.map(nutrientName).join(", ")}.` : "All selected visible deficiencies are represented in this plan."}</span>
    </div>
    <div>
      <strong>Safety filter</strong>
      <span>${filterText}</span>
    </div>
  `;
}

function mealCard(meal, selected) {
  const targetTags = meal.nutrients
    .filter((nutrient) => selected.includes(nutrient))
    .slice(0, 5)
    .map((nutrient) => `<span class="tag">${nutrientName(nutrient)}</span>`)
    .join("");

  const allTags = meal.nutrients
    .slice(0, 7)
    .map((nutrient) => `<span class="tag">${nutrientName(nutrient)}</span>`)
    .join("");

  return `
    <article class="meal-card" data-meal-index="${currentMeals.indexOf(meal)}" tabindex="0">
      <img src="${meal.image}" alt="${meal.name}">
      <div>
        <div class="meal-top">
          <span class="meal-time">${meal.time}</span>
          <span class="tag">${meal.type === "veg" ? "Veg" : "Non-Veg"}</span>
        </div>
        <h3>${meal.name}</h3>
        <p class="meal-meta">Targets ${targetTags ? "your selected deficiencies" : "balanced pregnancy nutrition"} with a practical home-style recipe.</p>
        <div class="meal-tags">${targetTags || allTags}</div>
        <details>
          <summary>Ingredients and method</summary>
          <div class="recipe-steps">
            <div>
              <strong>Ingredients</strong>
              <ul>${meal.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
            <div>
              <strong>Method</strong>
              <ol>${meal.method.map((step) => `<li>${step}</li>`).join("")}</ol>
            </div>
          </div>
        </details>
      </div>
    </article>
  `;
}

function renderRecipePreview(meal, selected) {
  if (!meal) {
    recipePreview.innerHTML = "<p>No recipe selected yet.</p>";
    return;
  }

  recipePreview.innerHTML = `
    <img src="${meal.image}" alt="${meal.name}">
    <h3>${meal.name}</h3>
    <p class="meal-meta">Best matched nutrients: ${meal.nutrients.filter((nutrient) => selected.includes(nutrient)).map(nutrientName).join(", ") || meal.nutrients.map(nutrientName).slice(0, 5).join(", ")}</p>
    <div class="recipe-steps">
      <div>
        <strong>Ingredients</strong>
        <ul>${meal.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div>
        <strong>Cooking method</strong>
        <ol>${meal.method.map((step) => `<li>${step}</li>`).join("")}</ol>
      </div>
    </div>
  `;
}

function activateMeal(index) {
  const selected = selectedNutrients();
  activeMealIndex = index;
  document.querySelectorAll(".meal-card").forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === index);
  });
  renderRecipePreview(currentMeals[index], selected);
}

function generatePlan(event) {
  event?.preventDefault();
  const trimester = document.querySelector("#trimester").value;
  const foodType = document.querySelector("input[name='foodType']:checked").value;
  const selected = selectedNutrients();
  const allergies = tokenize(document.querySelector("#allergies").value);
  const dislikes = tokenize(document.querySelector("#dislikes").value);
  const meals = chooseMeals({ foodType, selected, allergies, dislikes, trimester });
  currentMeals = meals;
  activeMealIndex = 0;

  resultsTitle.textContent = `Balanced ${trimesterLabels[trimester]} ${foodType === "veg" ? "veg" : "non-veg"} plan`;
  renderCoverage(meals, selected);
  updateProgress(selected, allergies, dislikes);
  renderInsights(meals, selected, allergies, dislikes);

  if (!meals.length) {
    mealList.innerHTML = `
      <div class="meal-card">
        <div>
          <h3>No safe meal combination found</h3>
          <p class="meal-meta">Try removing a dislike or allergy term, or add more recipes to the meal database for your team project.</p>
        </div>
      </div>
    `;
    renderRecipePreview(null, selected);
    return;
  }

  mealList.innerHTML = meals.map((meal) => mealCard(meal, selected)).join("");
  activateMeal(0);
}

toolbar.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-group]");
  if (!button) return;

  toolbar.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("active"));
  button.classList.add("active");
  syncVisibleSelections();
  renderNutrients(button.dataset.group);
});

selectPregnancy.addEventListener("click", () => {
  selectedIds.clear();
  nutrients.filter((nutrient) => nutrient.pregnancy).forEach((nutrient) => selectedIds.add(nutrient.id));
  const activeGroup = toolbar.querySelector(".chip.active")?.dataset.group || "all";
  renderNutrients(activeGroup);
  generatePlan();
});

clearNutrients.addEventListener("click", () => {
  selectedIds.clear();
  const activeGroup = toolbar.querySelector(".chip.active")?.dataset.group || "all";
  renderNutrients(activeGroup);
  generatePlan();
});

form.addEventListener("submit", generatePlan);
form.addEventListener("change", () => {
  syncVisibleSelections();
  generatePlan();
});

mealList.addEventListener("click", (event) => {
  const card = event.target.closest(".meal-card");
  if (!card) return;
  activateMeal(Number(card.dataset.mealIndex));
});

mealList.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".meal-card");
  if (!card) return;
  event.preventDefault();
  activateMeal(Number(card.dataset.mealIndex));
});

renderNutrients();
generatePlan();
