var recipes = [
    {
        title: "Beef Tacos",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        image: "pics/img 1.avif",
        rating: "4.6",
        reviews: "(278 reviews)",
        prepTime: 15,
        cookTime: 20,
        servings: "4 people",
        showWarning: false,
        tags: [
            { text: "Easy", class: "bg-success-subtle text-success" },
            { text: "Mexican", class: "bg-primary-subtle text-primary" }
        ],
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream"
        ],
        instructions: [
            "Heat oil in a large skillet over medium-high heat.",
            "Add ground beef and onion; cook until beef is browned.",
            "Drain excess fat. Stir in taco seasoning and water.",
            "Simmer for 5 minutes until thickened.",
            "Serve in taco shells with desired toppings."
        ],
        nutrition: [
            { label: "Calories", value: "480 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "18g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "58g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "20g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "4g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "780mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "Warm the taco shells in the oven for 5 minutes for extra crunch.",
            "Use lean ground beef to reduce excess fat.",
            "Add a squeeze of fresh lime juice right before eating."
        ]
    },
    {
        title: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces",
        image: "pics/img 2.jpg",
        rating: "4.7",
        reviews: "(389 reviews)",
        prepTime: 30,
        cookTime: 40,
        servings: "4 people",
        showWarning: true,
        tags: [
            { text: "Intermediate", class: "bg-warning-subtle text-warning" },
            { text: "Asian", class: "bg-info-subtle text-info" }
        ],
        ingredients: [
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes"
        ],
        instructions: [
            "Marinate chicken in yogurt and spices for at least 1 hour.",
            "Brown the chicken in a large pot, then remove and set aside.",
            "In the same pot, sauté onion, garlic, and ginger until fragrant.",
            "Stir in tomatoes and coconut cream; simmer for 15 minutes.",
            "Return chicken to the pot and cook until tender."
        ],
        nutrition: [
            { label: "Calories", value: "520 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "32g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "15g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "35g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "4g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "780mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "For best flavor, let the chicken marinate overnight.",
            "Serve with warm garlic naan or basmati rice.",
            "Adjust the chili powder if you prefer a milder curry."
        ]
    },
    {
        title: "Classic Creamy Pasta",
        description: "Simple and delicious white sauce pasta with mushrooms",
        image: "pics/img 3.jpg",
        rating: "4.8",
        reviews: "(150 reviews)",
        prepTime: 10,
        cookTime: 15,
        servings: "2 people",
        showWarning: false,
        tags: [
            { text: "Quick", class: "bg-success-subtle text-success" },
            { text: "Italian", class: "bg-primary-subtle text-primary" }
        ],
        ingredients: [
            "300g penne pasta",
            "200g mushrooms, sliced",
            "2 cups heavy cream",
            "1/2 cup parmesan cheese",
            "2 cloves garlic, minced",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Boil pasta in salted water until al dente.",
            "Sauté mushrooms and garlic in butter until browned.",
            "Pour in the cream and bring to a gentle simmer.",
            "Stir in parmesan cheese until the sauce thickens.",
            "Toss the cooked pasta in the sauce and serve immediately."
        ],
        nutrition: [
            { label: "Calories", value: "650 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "15g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "65g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "30g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "3g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "400mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "Save a cup of pasta water to thin out the sauce if it gets too thick.",
            "Freshly grated parmesan melts much better than pre-packaged."
        ]
    },
    {
        title: "Healthy Quinoa Salad",
        description: "Fresh Mediterranean quinoa salad with feta and lemon dressing",
        image: "pics/img 4.jpg",
        rating: "4.9",
        reviews: "(420 reviews)",
        prepTime: 20,
        cookTime: 15,
        servings: "3 people",
        showWarning: false,
        tags: [
            { text: "Healthy", class: "bg-success-subtle text-success" },
            { text: "Vegetarian", class: "bg-success text-white" }
        ],
        ingredients: [
            "1 cup quinoa, rinsed",
            "1 cucumber, diced",
            "1 cup cherry tomatoes, halved",
            "1/2 cup red onion, finely chopped",
            "1/2 cup feta cheese, crumbled",
            "1/4 cup kalamata olives",
            "Lemon vinaigrette dressing"
        ],
        instructions: [
            "Cook quinoa according to package directions and let it cool completely.",
            "Chop all vegetables while the quinoa is cooking.",
            "In a large bowl, combine cooled quinoa, vegetables, olives, and feta.",
            "Drizzle with lemon vinaigrette and toss well.",
            "Refrigerate for 30 minutes before serving to let flavors meld."
        ],
        nutrition: [
            { label: "Calories", value: "320 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "10g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "40g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "14g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "8g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "300mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "Rinse quinoa thoroughly before cooking to remove bitter coating.",
            "Let quinoa cool before adding fresh ingredients to keep them crisp.",
            "Add grilled chicken or chickpeas for extra protein."
        ]
    },
    {
        title: "Honey Garlic Glazed Salmon",
        description: "Tender salmon fillets cooked in a sweet and savory honey garlic sauce",
        image: "pics/img 5.jpg",
        rating: "4.8",
        reviews: "(512 reviews)",
        prepTime: 10,
        cookTime: 15,
        servings: "2 people",
        showWarning: false,
        tags: [
            { text: "Seafood", class: "bg-info-subtle text-info" },
            { text: "Healthy", class: "bg-success-subtle text-success" }
        ],
        ingredients: [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger, grated",
            "Sesame seeds for garnish",
            "Green onions, sliced"
        ],
        instructions: [
            "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
            "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
            "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes."
        ],
        nutrition: [
            { label: "Calories", value: "380 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "35g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "28g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "14g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "0g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "720mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "Don't overcook salmon - it should be slightly pink in the center",
            "Use wild-caught salmon for best flavor and nutrition",
            "Let the sauce caramelize slightly for deeper flavor",
            "Pair with steamed broccoli or asparagus for a complete meal"
        ]
    },
    {
        title: "Classic Margherita Pizza",
        description: "Traditional Italian pizza with fresh mozzarella, tomatoes, and basil",
        image: "pics/img 6.jpg",
        rating: "4.7",
        reviews: "(850 reviews)",
        prepTime: 25,
        cookTime: 15,
        servings: "2 people",
        showWarning: false,
        tags: [
            { text: "Italian", class: "bg-danger-subtle text-danger" },
            { text: "Vegetarian", class: "bg-success text-white" }
        ],
        ingredients: [
            "1 pizza dough",
            "1/2 cup pizza sauce",
            "200g fresh mozzarella cheese, sliced",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Preheat oven to 475°F (245°C).",
            "Roll out the pizza dough on a floured surface.",
            "Spread pizza sauce evenly over the dough.",
            "Top with slices of fresh mozzarella.",
            "Bake for 12-15 minutes until the crust is golden and cheese is bubbly.",
            "Garnish with fresh basil leaves and a drizzle of olive oil before serving."
        ],
        nutrition: [
            { label: "Calories", value: "450 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "18g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "55g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "16g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "3g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "600mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "Use a pizza stone for a crispier crust.",
            "Don't overload the pizza with toppings to prevent a soggy center.",
            "Tear the basil by hand instead of cutting it to prevent bruising."
        ]
    },
    {
        title: "Slow Cooker Beef Stew",
        description: "Hearty and comforting beef stew with tender vegetables",
        image: "pics/img 7.jpg",
        rating: "4.8",
        reviews: "(640 reviews)",
        prepTime: 20,
        cookTime: 240,
        servings: "6 people",
        showWarning: true,
        tags: [
            { text: "Slow Cooker", class: "bg-warning-subtle text-warning" },
            { text: "Dinner", class: "bg-primary-subtle text-primary" }
        ],
        ingredients: [
            "800g beef chuck, cubed",
            "4 carrots, chopped",
            "3 potatoes, diced",
            "1 onion, chopped",
            "3 cups beef broth",
            "2 tablespoons tomato paste",
            "2 cloves garlic, minced",
            "1 teaspoon dried thyme",
            "Salt and pepper"
        ],
        instructions: [
            "Sear the beef cubes in a skillet over high heat until browned on all sides.",
            "Transfer the beef to the slow cooker.",
            "Add all the vegetables, broth, tomato paste, garlic, and spices.",
            "Stir well to combine.",
            "Cover and cook on low for 8 hours or high for 4 hours until meat is tender.",
            "Serve hot with crusty bread."
        ],
        nutrition: [
            { label: "Calories", value: "410 kcal", icon: "fa-fire", customClass: "icon-calories" },
            { label: "Protein", value: "35g", icon: "fa-dumbbell", customClass: "icon-protein" },
            { label: "Carbohydrates", value: "25g", icon: "fa-wheat-awn", customClass: "icon-carbs" },
            { label: "Fat", value: "18g", icon: "fa-droplet", customClass: "icon-fat" },
            { label: "Fiber", value: "5g", icon: "fa-seedling", customClass: "icon-fiber" },
            { label: "Sodium", value: "850mg", icon: "fa-cube", customClass: "icon-sodium" }
        ],
        tips: [
            "Searing the beef first adds a rich depth of flavor.",
            "Cut vegetables in large uniform pieces so they don't turn to mush.",
            "Add peas in the last 15 minutes of cooking for a pop of color."
        ]
    }
];

var currentRecipeIndex = -1;
var currentActiveTab = 'Ingredients';

var elements = {
    image: document.getElementById('recipe-image'),
    rating: document.getElementById('recipe-rating'),
    reviews: document.getElementById('recipe-reviews'),
    prepTime: document.getElementById('prep-time'),
    cookTime: document.getElementById('cook-time'),
    servings: document.getElementById('servings'),
    tags: document.getElementById('recipe-tags'),
    title: document.getElementById('recipe-title'),
    description: document.getElementById('recipe-description'),
    warning: document.getElementById('recipe-warning'),
    tabContent: document.getElementById('ingredients-list'),
    tryBtn: document.getElementById('try-another-btn'),
    navLinks: document.querySelectorAll('.custom-tabs .nav-link')
};

function getRandomRecipe() {
    var newIndex;
    do {
        newIndex = Math.floor(Math.random() * recipes.length);
    } while (newIndex === currentRecipeIndex && recipes.length > 1);

    currentRecipeIndex = newIndex;
    return recipes[newIndex];
}

function renderTabContent(recipe) {
    if (currentActiveTab === 'Ingredients') {
        elements.tabContent.innerHTML = `
            <div class="bg-light-orange rounded-4 p-4">
                ${recipe.ingredients.map((ingredient, index) => `
                    <div class="d-flex align-items-center mb-3">
                        <span class="list-number me-3">${index + 1}</span> 
                        <span class="text-secondary fw-medium">${ingredient}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }
    else if (currentActiveTab === 'Instructions') {
        elements.tabContent.innerHTML = recipe.instructions.map((step, index) => `
            <div class="d-flex align-items-center mb-4 pe-2">
                <span class="step-number me-4">${index + 1}</span> 
                <span class="text-secondary fw-medium lh-base">${step}</span>
            </div>
        `).join('');
    }
    else if (currentActiveTab === 'Nutrition') {
        elements.tabContent.innerHTML = `
            <div class="row g-2 g-md-3">
                ${recipe.nutrition.map(item => `
                    <div class="col-12 col-sm-6">
                        <div class="nutrition-card p-2 p-sm-3 d-flex justify-content-between align-items-center h-100">
                            <div class="d-flex align-items-center gap-2 gap-sm-3">
                                <div class="${item.customClass} rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 35px; height: 35px;">
                                    <i class="fa-solid ${item.icon}"></i>
                                </div>
                                <span class="text-secondary fw-medium" style="font-size: 0.9rem;">${item.label}</span>
                            </div>
                            <span class="fw-bold text-dark">${item.value}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    else if (currentActiveTab === 'Chef\'s Tips') {
        elements.tabContent.innerHTML = recipe.tips.map(tip => `
            <div class="tip-card p-3 mb-3 d-flex align-items-center gap-3 shadow-sm">
                <div class="tip-icon">
                    <i class="fa-solid fa-check"></i>
                </div>
                <span class="text-secondary fw-medium">${tip}</span>
            </div>
        `).join('');
    }
}

function renderRecipe(recipe) {
    elements.image.src = recipe.image;
    elements.rating.innerText = recipe.rating;
    elements.reviews.innerText = recipe.reviews;
    elements.prepTime.innerText = `${recipe.prepTime} min`;
    elements.cookTime.innerText = `${recipe.cookTime} min`;
    elements.servings.innerText = recipe.servings;
    elements.title.innerText = recipe.title;
    elements.description.innerText = recipe.description;

    if (recipe.showWarning) {
        elements.warning.classList.remove('d-none');
    } else {
        elements.warning.classList.add('d-none');
    }

    elements.tags.innerHTML = recipe.tags.map(tag =>
        `<span class="badge rounded-pill ${tag.class} px-3 py-2">${tag.text}</span>`
    ).join('');

    renderTabContent(recipe);
}

elements.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        elements.navLinks.forEach(nav => {
            nav.classList.remove('active', 'text-orange', 'fw-bold');
            nav.classList.add('text-muted');
        });

        var clickedTab = e.currentTarget;
        clickedTab.classList.remove('text-muted');
        clickedTab.classList.add('active', 'text-orange', 'fw-bold');

        currentActiveTab = clickedTab.innerText.trim();
        renderTabContent(recipes[currentRecipeIndex]);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    elements.warning.classList.add('d-none');
    var initialRecipe = getRandomRecipe();
    renderRecipe(initialRecipe);
});

elements.tryBtn.addEventListener('click', () => {
    var newRecipe = getRandomRecipe();
    renderRecipe(newRecipe);
});