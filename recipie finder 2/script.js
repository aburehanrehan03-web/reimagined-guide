// Sample recipe data with real dish photos and video links
const recipes = [
    {
        id: 1,
        title: "Butter Chicken",
        description: "Creamy and rich Indian curry with tender chicken in tomato-based sauce",
        cuisine: "indian",
        image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
        videoId: "a03c7FoKn0Y", // YouTube video ID
        time: "45 mins",
        difficulty: "Medium",
        ingredients: [
            "2 lbs chicken breast, cubed",
            "1 cup heavy cream",
            "1 can crushed tomatoes",
            "2 tbsp butter",
            "1 onion, diced",
            "3 cloves garlic",
            "1 inch ginger",
            "2 tsp garam masala",
            "1 tsp cumin",
            "Salt to taste"
        ],
        instructions: [
            "Marinate chicken with yogurt and spices for 30 minutes",
            "Heat butter in a large pan and cook chicken until golden",
            "Remove chicken and sauté onions, garlic, and ginger",
            "Add tomatoes and spices, simmer for 10 minutes",
            "Add chicken back and pour in cream",
            "Simmer for 15 minutes until thick and creamy",
            "Serve with rice or naan"
        ]
    },
    {
        id: 2,
        title: "Kung Pao Chicken",
        description: "Spicy Sichuan stir-fry with chicken, peanuts, and dried chilies",
        cuisine: "chinese",
        dietary: "non-vegetarian",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
        videoId: "QbcTTFox6n4",
        time: "25 mins",
        difficulty: "Easy",
        ingredients: [
            "1 lb chicken thighs, diced",
            "1/2 cup roasted peanuts",
            "8-10 dried chilies",
            "3 green onions",
            "2 tbsp soy sauce",
            "1 tbsp rice vinegar",
            "1 tsp sugar",
            "2 cloves garlic",
            "1 inch ginger"
        ],
        instructions: [
            "Cut chicken into small cubes",
            "Heat oil in wok and fry dried chilies",
            "Add chicken and stir-fry until cooked",
            "Add garlic, ginger, and sauce mixture",
            "Toss in peanuts and green onions",
            "Serve immediately with rice"
        ]
    },
    {
        id: 3,
        title: "Spaghetti Carbonara",
        description: "Classic Roman pasta with eggs, cheese, pancetta, and black pepper",
        cuisine: "italian",
        dietary: "non-vegetarian",
        image: "https://images.unsplash.com/photo-1588013273468-315900bafd4d?w=400",
        videoId: "3AAdKl1UYZs",
        time: "20 mins",
        difficulty: "Medium",
        ingredients: [
            "400g spaghetti",
            "200g pancetta or guanciale",
            "4 large eggs",
            "100g Pecorino Romano cheese",
            "Black pepper",
            "Salt"
        ],
        instructions: [
            "Boil pasta in salted water until al dente",
            "Fry pancetta until crispy",
            "Beat eggs with grated cheese and pepper",
            "Drain pasta, reserving pasta water",
            "Mix hot pasta with pancetta",
            "Add egg mixture off heat, tossing quickly",
            "Add pasta water if needed for creaminess"
        ]
    },
    {
        id: 4,
        title: "Classic Beef Burger",
        description: "Juicy beef patty with fresh toppings and special sauce",
        cuisine: "western",
        dietary: "non-vegetarian",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
        videoId: "iM_KMYulI_s",
        time: "30 mins",
        difficulty: "Easy",
        ingredients: [
            "1 lb ground beef (80/20)",
            "4 burger buns",
            "4 cheese slices",
            "Lettuce, tomato, onion",
            "Pickles",
            "Ketchup, mustard, mayo",
            "Salt and pepper"
        ],
        instructions: [
            "Form beef into 4 patties",
            "Season with salt and pepper",
            "Heat grill or pan to medium-high",
            "Cook patties 4-5 minutes per side",
            "Add cheese in last minute",
            "Toast buns lightly",
            "Assemble with desired toppings"
        ]
    },
    {
        id: 5,
        title: "Chicken Biryani",
        description: "Fragrant basmati rice layered with spiced chicken and saffron",
        cuisine: "indian",
        dietary: "non-vegetarian",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d241?w=400",
        videoId: "HUpGNONNjUE",
        time: "90 mins",
        difficulty: "Hard",
        ingredients: [
            "2 cups basmati rice",
            "1 kg chicken, cut in pieces",
            "2 onions, sliced",
            "1 cup yogurt",
            "Saffron soaked in milk",
            "Ginger-garlic paste",
            "Biryani spices",
            "Mint and cilantro"
        ],
        instructions: [
            "Marinate chicken with yogurt and spices",
            "Partially cook rice with whole spices",
            "Fry onions until golden and crispy",
            "Cook marinated chicken until tender",
            "Layer rice and chicken alternately",
            "Top with fried onions and saffron milk",
            "Cook on dum (slow heat) for 45 minutes"
        ]
    },
    {
        id: 6,
        title: "Sweet and Sour Pork",
        description: "Crispy pork pieces in tangy sweet and sour sauce with pineapple",
        cuisine: "chinese",
        dietary: "non-vegetarian",
        image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400",
        videoId: "WujehK7kYLY",
        time: "35 mins",
        difficulty: "Medium",
        ingredients: [
            "1 lb pork shoulder, cubed",
            "1 cup pineapple chunks",
            "1 bell pepper",
            "1 onion",
            "3 tbsp ketchup",
            "2 tbsp vinegar",
            "2 tbsp sugar",
            "Cornstarch for coating"
        ],
        instructions: [
            "Cut pork into bite-sized pieces",
            "Coat pork in cornstarch and fry until crispy",
            "Prepare sauce with ketchup, vinegar, and sugar",
            "Stir-fry vegetables until crisp-tender",
            "Add pineapple and sauce to vegetables",
            "Toss in fried pork and coat well",
            "Serve immediately over rice"
        ]
    },
    {
        id: 7,
        title: "Margherita Pizza",
        description: "Classic Italian pizza with tomato sauce, mozzarella, and fresh basil",
        cuisine: "italian",
        dietary: "vegetarian",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
        videoId: "1-SJGQ2HLp8",
        time: "90 mins",
        difficulty: "Medium",
        ingredients: [
            "Pizza dough",
            "San Marzano tomatoes",
            "Fresh mozzarella",
            "Fresh basil leaves",
            "Extra virgin olive oil",
            "Salt",
            "Garlic"
        ],
        instructions: [
            "Prepare pizza dough and let rise",
            "Make sauce with crushed tomatoes and salt",
            "Stretch dough into round shape",
            "Spread thin layer of sauce",
            "Add torn mozzarella pieces",
            "Bake at 500°F for 10-12 minutes",
            "Top with fresh basil and olive oil"
        ]
    },
    {
        id: 8,
        title: "BBQ Pulled Pork",
        description: "Slow-cooked pork shoulder in smoky BBQ sauce, perfect for sandwiches",
        cuisine: "western",
        dietary: "non-vegetarian",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
        videoId: "LbzEa_juegs",
        time: "8 hours",
        difficulty: "Easy",
        ingredients: [
            "3 lb pork shoulder",
            "BBQ sauce",
            "Brown sugar",
            "Paprika",
            "Garlic powder",
            "Onion powder",
            "Salt and pepper",
            "Burger buns"
        ],
        instructions: [
            "Rub pork with spice mixture",
            "Place in slow cooker",
            "Cook on low for 8 hours",
            "Remove and shred with forks",
            "Mix with BBQ sauce",
            "Serve on toasted buns",
            "Add coleslaw if desired"
        ]
    },
    // Adding more vegetarian and vegan recipes
    {
        id: 9,
        title: "Palak Paneer",
        description: "Creamy spinach curry with soft paneer cubes, a vegetarian Indian favorite",
        cuisine: "indian",
        dietary: "vegetarian",
        image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?w=400",
        videoId: "Usp1LBGdMCY",
        time: "40 mins",
        difficulty: "Medium",
        ingredients: [
            "500g fresh spinach",
            "200g paneer, cubed",
            "1 onion, chopped",
            "3 cloves garlic",
            "1 inch ginger",
            "2 green chilies",
            "1/2 cup cream",
            "Cumin, coriander, garam masala",
            "Salt to taste"
        ],
        instructions: [
            "Blanch spinach and blend into puree",
            "Fry paneer cubes until golden, set aside",
            "Sauté onions, garlic, ginger until soft",
            "Add spices and cook for 2 minutes",
            "Add spinach puree and simmer",
            "Add cream and fried paneer",
            "Garnish with garam masala and serve"
        ]
    },
    {
        id: 10,
        title: "Vegetable Fried Rice",
        description: "Colorful wok-fried rice with mixed vegetables and soy sauce",
        cuisine: "chinese",
        dietary: "vegan",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
        videoId: "qH__o17xHls",
        time: "20 mins",
        difficulty: "Easy",
        ingredients: [
            "3 cups cooked rice (day-old)",
            "1 cup mixed vegetables (carrots, peas, corn)",
            "2 green onions, chopped",
            "3 cloves garlic, minced",
            "2 tbsp soy sauce",
            "1 tbsp sesame oil",
            "1 tsp ginger, minced",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Heat oil in large wok or pan",
            "Stir-fry garlic and ginger until fragrant",
            "Add mixed vegetables, cook until tender",
            "Add day-old rice, breaking up clumps",
            "Stir in soy sauce and sesame oil",
            "Add green onions and season",
            "Serve hot as main or side dish"
        ]
    },
    {
        id: 11,
        title: "Mushroom Risotto",
        description: "Creamy Italian rice dish with wild mushrooms and Parmesan cheese",
        cuisine: "italian",
        dietary: "vegetarian",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400",
        videoId: "ZN4ONK_5Ato",
        time: "45 mins",
        difficulty: "Hard",
        ingredients: [
            "1.5 cups Arborio rice",
            "500g mixed mushrooms",
            "1 onion, finely chopped",
            "3 cloves garlic",
            "1/2 cup white wine",
            "4 cups warm vegetable stock",
            "1/2 cup Parmesan cheese",
            "2 tbsp butter",
            "Fresh herbs (thyme, parsley)"
        ],
        instructions: [
            "Sauté mushrooms until golden, set aside",
            "Cook onion and garlic until soft",
            "Add rice, stir until coated with oil",
            "Add wine, stir until absorbed",
            "Add warm stock one ladle at a time",
            "Stir constantly for 18-20 minutes",
            "Fold in mushrooms, butter, and cheese",
            "Garnish with herbs and serve immediately"
        ]
    },
    {
        id: 12,
        title: "Quinoa Buddha Bowl",
        description: "Nutritious bowl with quinoa, roasted vegetables, and tahini dressing",
        cuisine: "western",
        dietary: "vegan",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
        videoId: "SIicFbz5Pf0",
        time: "35 mins",
        difficulty: "Easy",
        ingredients: [
            "1 cup quinoa",
            "2 cups mixed vegetables (sweet potato, broccoli, bell peppers)",
            "1 avocado, sliced",
            "1/4 cup pumpkin seeds",
            "2 tbsp tahini",
            "1 lemon, juiced",
            "2 tbsp olive oil",
            "Salt, pepper, cumin"
        ],
        instructions: [
            "Cook quinoa according to package directions",
            "Roast vegetables with olive oil and spices",
            "Make tahini dressing with lemon and olive oil",
            "Arrange quinoa in bowl",
            "Top with roasted vegetables and avocado",
            "Sprinkle with pumpkin seeds",
            "Drizzle with tahini dressing before serving"
        ]
    },
    {
        id: 13,
        title: "Chana Masala",
        description: "Spicy chickpea curry in rich tomato gravy, naturally vegan",
        cuisine: "indian",
        dietary: "vegan",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
        videoId: "maVVt_45PJo",
        time: "35 mins",
        difficulty: "Medium",
        ingredients: [
            "2 cups cooked chickpeas",
            "1 large onion, chopped",
            "3 tomatoes, chopped",
            "3 cloves garlic",
            "1 inch ginger",
            "2 tsp garam masala",
            "1 tsp turmeric",
            "1 tsp cumin seeds",
            "Fresh cilantro for garnish"
        ],
        instructions: [
            "Heat oil and add cumin seeds",
            "Sauté onions until golden brown",
            "Add garlic, ginger, and spices",
            "Add tomatoes and cook until soft",
            "Add chickpeas and simmer",
            "Add water if needed for consistency",
            "Garnish with cilantro and serve with rice"
        ]
    },
    {
        id: 14,
        title: "Vegan Pasta Primavera",
        description: "Light pasta dish with seasonal vegetables in olive oil and herbs",
        cuisine: "italian",
        dietary: "vegan",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
        videoId: "4NQITFVcxjI",
        time: "25 mins",
        difficulty: "Easy",
        ingredients: [
            "400g pasta (penne or spaghetti)",
            "2 zucchini, sliced",
            "1 bell pepper, strips",
            "1 cup cherry tomatoes",
            "3 cloves garlic, minced",
            "1/4 cup olive oil",
            "Fresh basil and parsley",
            "Red pepper flakes",
            "Nutritional yeast (optional)"
        ],
        instructions: [
            "Cook pasta according to package directions",
            "Heat olive oil in large pan",
            "Sauté garlic until fragrant",
            "Add vegetables, cook until tender-crisp",
            "Toss with cooked pasta",
            "Add fresh herbs and seasonings",
            "Serve with nutritional yeast if desired"
        ]
    },
    {
        id: 15,
        title: "Black Bean Tacos",
        description: "Flavorful vegan tacos with spiced black beans and fresh toppings",
        cuisine: "western",
        dietary: "vegan",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400",
        videoId: "qFKDvgm4yQE",
        time: "20 mins",
        difficulty: "Easy",
        ingredients: [
            "2 cups black beans, cooked",
            "8 corn tortillas",
            "1 onion, diced",
            "2 cloves garlic",
            "1 tsp cumin",
            "1 tsp paprika",
            "Avocado, lettuce, tomatoes",
            "Lime wedges",
            "Fresh cilantro"
        ],
        instructions: [
            "Sauté onion and garlic until soft",
            "Add black beans and spices",
            "Mash beans slightly while heating",
            "Warm tortillas in dry pan",
            "Fill tortillas with bean mixture",
            "Top with fresh vegetables",
            "Serve with lime wedges and cilantro"
        ]
    }
];

// User management variables
let currentUser = null;
let users = [
    {
        id: 1,
        username: 'admin',
        password: 'admin123',
        email: 'admin@recipefinder.com',
        isAdmin: true,
        registeredAt: new Date().toLocaleString(),
        lastLogin: new Date().toLocaleString()
    },
    {
        id: 2,
        username: 'foodie',
        password: 'password123',
        email: 'foodie@example.com',
        isAdmin: false,
        registeredAt: new Date().toLocaleString(),
        lastLogin: new Date().toLocaleString()
    }
];
let isAuthMode = 'login';

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', function() {
    init();
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.1)';
            header.style.backdropFilter = 'blur(10px)';
        }
    });
});

// Initialize the app
function init() {
    displayRecipes(recipes);
    updateUI();
    
    // Add event listeners
    document.getElementById('authForm').addEventListener('submit', handleAuth);
    
    // Close modals when clicking outside
    document.getElementById('authModal').addEventListener('click', function(e) {
        if (e.target === this) hideAuthModal();
    });
    
    document.getElementById('recipeModal').addEventListener('click', function(e) {
        if (e.target === this) hideRecipeModal();
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideAuthModal();
            hideRecipeModal();
        }
    });
}

// Authentication Functions
function showAuthModal(mode) {
    isAuthMode = mode;
    const modal = document.getElementById('authModal');
    const title = document.getElementById('authTitle');
    const submit = document.getElementById('authSubmit');
    const switchText = document.getElementById('authSwitch');
    const emailGroup = document.getElementById('emailGroup');

    if (mode === 'login') {
        title.textContent = 'Login';
        submit.textContent = 'Login';
        switchText.innerHTML = 'Don\'t have an account? <a href="#" onclick="switchAuthMode()">Register</a>';
        emailGroup.style.display = 'none';
    } else {
        title.textContent = 'Register';
        submit.textContent = 'Register';
        switchText.innerHTML = 'Already have an account? <a href="#" onclick="switchAuthMode()">Login</a>';
        emailGroup.style.display = 'block';
    }

    modal.style.display = 'flex';
}

function hideAuthModal() {
    document.getElementById('authModal').style.display = 'none';
    document.getElementById('authForm').reset();
}

function switchAuthMode() {
    isAuthMode = isAuthMode === 'login' ? 'register' : 'login';
    showAuthModal(isAuthMode);
}

function handleAuth(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const email = document.getElementById('email').value;

    if (isAuthMode === 'login') {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            currentUser = user;
            user.lastLogin = new Date().toLocaleString();
            updateUI();
            hideAuthModal();
            alert('Login successful! Welcome to RecipeFinder!');
            
            // Add floating button for admin
            if (user.isAdmin) {
                setTimeout(addFloatingButton, 1000);
            }
        } else {
            alert('Invalid credentials! Try username: admin, password: admin123');
        }
    } else {
        if (users.find(u => u.username === username)) {
            alert('Username already exists!');
            return;
        }
        
        const newUser = {
            id: Date.now(),
            username,
            password,
            email,
            isAdmin: username === 'admin',
            registeredAt: new Date().toLocaleString(),
            lastLogin: new Date().toLocaleString()
        };
        
        users.push(newUser);
        currentUser = newUser;
        updateUI();
        hideAuthModal();
        alert('Registration successful! Welcome to RecipeFinder!');
    }
}

function logout() {
    currentUser = null;
    updateUI();
    showSection('home');
    alert('You have been logged out successfully!');
    
    // Remove floating button
    const fab = document.querySelector('.floating-btn');
    if (fab) fab.remove();
}

function updateUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userSection = document.getElementById('user-section');
    const welcomeText = document.getElementById('welcome-text');
    const adminLink = document.getElementById('admin-link');

    if (currentUser) {
        authButtons.style.display = 'none';
        userSection.style.display = 'flex';
        welcomeText.textContent = `Welcome, ${currentUser.username}!`;
        
        if (currentUser.isAdmin) {
            adminLink.classList.remove('hidden');
            updateMembersList();
        } else {
            adminLink.classList.add('hidden');
        }
    } else {
        authButtons.style.display = 'flex';
        userSection.style.display = 'none';
    }
}

// Recipe Functions
function displayRecipes(recipesToShow) {
    const grid = document.getElementById('recipesGrid');
    grid.innerHTML = '';

    recipesToShow.forEach((recipe, index) => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.onclick = () => showRecipeDetail(recipe);

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-info">
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span>🕒 ${recipe.time}</span>
                    <span>📊 ${recipe.difficulty}</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function showRecipeDetail(recipe) {
    const modal = document.getElementById('recipeModal');
    const image = document.getElementById('modalRecipeImage');
    const title = document.getElementById('modalRecipeTitle');
    const description = document.getElementById('modalRecipeDescription');
    const video = document.getElementById('modalRecipeVideo');
    const ingredients = document.getElementById('modalRecipeIngredients');
    const instructions = document.getElementById('modalRecipeInstructions');

    image.src = recipe.image;
    title.textContent = recipe.title;
    description.textContent = recipe.description;

    // YouTube video embed
    video.innerHTML = `
        <iframe 
            src="https://www.youtube.com/embed/${recipe.videoId}" 
            frameborder="0" 
            allowfullscreen>
        </iframe>
    `;

    // Ingredients list
    ingredients.innerHTML = '';
    recipe.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        li.style.marginBottom = '0.5rem';
        ingredients.appendChild(li);
    });

    // Instructions list
    instructions.innerHTML = '';
    recipe.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.textContent = instruction;
        li.style.marginBottom = '0.5rem';
        instructions.appendChild(li);
    });

    modal.style.display = 'flex';
}

function hideRecipeModal() {
    document.getElementById('recipeModal').style.display = 'none';
}

function filterByCuisine(cuisine) {
    // Update active tab
    document.querySelectorAll('.cuisine-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter recipes
    const filtered = cuisine === 'all' ? recipes : recipes.filter(r => r.cuisine === cuisine);
    displayRecipes(filtered);
}

function searchRecipes() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.cuisine.toLowerCase().includes(query)
    );
    displayRecipes(filtered);
    
    // Show recipes section when searching
    showSection('recipes');
}

// Navigation Functions
function showSection(section) {
    // Hide all sections
    document.getElementById('homeSection').style.display = section === 'home' ? 'block' : 'none';
    document.getElementById('recipesSection').style.display = section === 'recipes' || section === 'home' ? 'block' : 'none';
    document.getElementById('adminSection').style.display = section === 'admin' ? 'block' : 'none';

    if (section === 'admin' && currentUser && currentUser.isAdmin) {
        updateMembersList();
    }
}

// Admin Functions
function updateMembersList() {
    const membersList = document.getElementById('membersList');
    membersList.innerHTML = '<h3>Registered Members</h3>';

    if (users.length === 0) {
        membersList.innerHTML += '<p>No registered members yet.</p>';
        return;
    }

    users.forEach(user => {
        const memberDiv = document.createElement('div');
        memberDiv.className = 'member-item';
        memberDiv.innerHTML = `
            <div>
                <strong>${user.username}</strong>
                <br>
                <small>Email: ${user.email || 'Not provided'}</small>
                <br>
                <small>Registered: ${user.registeredAt}</small>
            </div>
            <div>
                <div class="login-status">Last Login: ${user.lastLogin}</div>
                ${user.isAdmin ? '<span style="color: #e74c3c; font-weight: bold;">Admin</span>' : '<span style="color: #3498db;">Member</span>'}
            </div>
        `;
        membersList.appendChild(memberDiv);
    });
}

// Add floating action button for admin
function addFloatingButton() {
    // Remove existing button if any
    const existingFab = document.querySelector('.floating-btn');
    if (existingFab) existingFab.remove();
    
    const fab = document.createElement('div');
    fab.className = 'floating-btn';
    fab.innerHTML = '+';
    fab.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        background: linear-gradient(45deg, #ff6b6b, #ee5a24);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(255, 107, 107, 0.4);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    fab.onmouseover = () => fab.style.transform = 'scale(1.1)';
    fab.onmouseout = () => fab.style.transform = 'scale(1)';
    fab.onclick = () => alert('Add Recipe feature - Coming Soon! This would allow admins to add new recipes to the database.');
    
    document.body.appendChild(fab);
}