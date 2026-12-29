const isFrench = Boolean(
  document.documentElement.lang &&
  document.documentElement.lang.toLowerCase().startsWith("fr")
);

const langKey = isFrench ? "fr" : "en";

const translations = {
  en: {
    about: "about",
    multiplyBy: "Multiply by",
    divideBy: "Divide by",
    total: "Total",
    flour: "Flour",
    water: "Water / liquid",
    salt: "Salt",
    yeast: "Yeast",
    extras: "Extras",
    samePan: "Same pan size — no change needed.",
    scaleUpPan: (factor) => `Multiply your recipe ingredients by ${factor}.`,
    scaleDownPan: (factor) => `Scale your recipe down (multiply by ${factor}).`,
    sourcePrefix: "Source:",
    watchVideo: "Watch my video on Instagram",
    inspirationPrefix: "Original recipe inspiration:",
    panSizeLabel: "Pan size",
    bakeTimeLabel: "Bake",
    servingsLabel: "Servings",
    ingredientsHeading: "Ingredients",
    instructionsHeading: "Instructions",
    recipeNotFound: "Recipe not found.",
    metricBtn: "Metric (g)",
    usBtn: "US (cups)",
    badgeLabels: {
      popular: "Popular",
      favorite: "Favorite",
      latest: "Latest"
    },
    units: {
      g: "g",
      cup: "US cups",
      tbsp: "tbsp",
      tsp: "tsp",
      oz: "oz"
    }
  },
  fr: {
    about: "environ",
    multiplyBy: "Multiplier par",
    divideBy: "Diviser par",
    total: "Total",
    flour: "Farine",
    water: "Eau / liquide",
    salt: "Sel",
    yeast: "Levure",
    extras: "Extras",
    samePan: "Même taille de moule — aucun changement nécessaire.",
    scaleUpPan: (factor) => `Multipliez vos ingrédients par ${factor}.`,
    scaleDownPan: (factor) => `Réduisez la recette (multipliez par ${factor}).`,
    sourcePrefix: "Source :",
    watchVideo: "Voir ma vidéo sur Instagram",
    inspirationPrefix: "Recette originale d’inspiration :",
    panSizeLabel: "Taille du moule",
    bakeTimeLabel: "Cuisson",
    servingsLabel: "Portions",
    ingredientsHeading: "Ingrédients",
    instructionsHeading: "Instructions",
    recipeNotFound: "Recette introuvable.",
    metricBtn: "Métrique (g)",
    usBtn: "US (tasses)",
    badgeLabels: {
      popular: "Populaire",
      favorite: "Préférée",
      latest: "Nouveau"
    },
    units: {
      g: "g",
      cup: "tasses US",
      tbsp: "c. à soupe",
      tsp: "c. à café",
      oz: "oz"
    }
  }
};

const i18n = translations[langKey];

const STORAGE_KEYS = {
  clicks: "recipeHub_clicks_v1",
  recent: "recipeHub_recentlyViewed_v1"
};

function getClickCounts() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.clicks));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function getRecentlyViewedIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.recent));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function recordRecipeUsage(recipeId) {
  const clicks = getClickCounts();
  clicks[recipeId] = (Number(clicks[recipeId]) || 0) + 1;
  localStorage.setItem(STORAGE_KEYS.clicks, JSON.stringify(clicks));

  const recent = getRecentlyViewedIds().filter((id) => id !== recipeId);
  recent.unshift(recipeId);
  localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recent.slice(0, 10)));
}

function getAllRecipes(catalog) {
  return catalog;
}

function getLatestRecipes(catalog, limit = 3) {
  return catalog.slice(0, limit);
}

function getPopularRecipes(catalog, limit = 6) {
  const clicks = getClickCounts();
  return [...catalog]
    .map((recipe) => ({
      recipe,
      score: (Number(recipe.baseUses) || 0) + (Number(clicks[recipe.id]) || 0)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.recipe);
}

function getRecentlyViewedRecipes(catalog, limit = 6) {
  const byId = new Map(catalog.map((recipe) => [recipe.id, recipe]));
  return getRecentlyViewedIds()
    .map((id) => byId.get(id))
    .filter(Boolean)
    .slice(0, limit);
}

function getHomeFavorites(
  catalog,
  favoriteIds = [
    "brownie-cookies",
    "coffee-caramel-mocha-cupcakes",
    "brown-butter-dark-chocolate-chip-cookies"
  ]
) {
  const byId = new Map(catalog.map((recipe) => [recipe.id, recipe]));
  return favoriteIds.map((id) => byId.get(id)).filter(Boolean);
}

// --- Central Recipe Catalog (Add one object per new recipe) ---
const recipeCatalog = [
  {
    id: "sugar-cookies-royal-icing",
    toolKey: "sugarCookiesRoyalIcing",
    href: isFrench ? "recipe-fr.html?id=sugar-cookies-royal-icing" : "recipe.html?id=sugar-cookies-royal-icing",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_4171.jpeg",
    photoPosition: "50% 50%",
    photoScale: 1.20,
    tags: [
      "sugar cookie",
      "sugar cookies",
      "biscuits sablés",
      "royal icing",
      "glaçage royal",
      "cookies",
      "biscuits",
      "baking",
      "dessert"
    ],
    en: {
      title: "Sugar Cookies & Royal Icing",
      subtitle: "",
      meta: "24 cookies - 3h",
      credit: "Cooking with Karli & Preppy Kitchen",
      imgAlt: "Sugar cookies decorated with royal icing",
      pan: "Ungreased cookie sheet",
      bakeTime: "7–11 min at 350°F (180°C)",
      servings: 24,
      servingsText: "About 24 cookies",
      videoUrl: "https://www.instagram.com/reel/DhTGIxCOLZr/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://cookingwithkarli.com/perfect-sugar-cookie-recipe/#wprm-recipe-video-container-4886",
      sourceLabel: "Cooking with Karli — Sugar cookie recipe",
      decoUrl: "https://preppykitchen.com/royal-icing/#recipe",
      decoLabel: "Preppy Kitchen — Royal icing recipe",
      ingredientGroups: [
        {
          heading: "Cookies",
          items: [
            { name: "Butter, room temperature", amount: 222, unit: "g", us: "1 cup" },
            { name: "Granulated sugar", amount: 230, unit: "g", us: "1 cup" },
            { name: "Vanilla extract", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Egg", amount: 1, unit: "" },
            { name: "All-purpose flour", amount: 456, unit: "g", us: "3 cups" },
            { name: "Baking powder", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Royal icing (below)", amount: 1, unit: "batch", us: "1 batch" }
          ]
        },
        {
          heading: "Royal Icing",
          items: [
            { name: "Egg whites", amount: 3, unit: "" },
            { name: "Confectioners’ sugar", amount: 450, unit: "g", us: "1 lb" },
            { name: "Vanilla extract", amount: 1, unit: "tsp", us: "1 tsp" }
          ]
        }
      ],
      instructions: [
        "Cookies: Preheat oven to 350°F (180°C).",
        "Cream together the butter (1 cup / 222g) and granulated sugar (1 cup / 230g) in the bowl of a stand mixer for a full 2 minutes.",
        "Scrape sides and add in vanilla extract (2 tsp) and egg (1). Mix until combined.",
        "Add flour (3 cups / 456g) and baking powder (2 tsp) to the bowl. Mix slowly at first, gradually getting faster until the dough comes together. The texture should be like Play-Doh. Add a little flour or water if needed to get a soft, pliable consistency.",
        "Use a rolling pin and roll the dough onto a floured surface until 1/4–1/2 inch thick, depending on the size of your cookie cutter. (The cookies will not rise or get thinner while baking, so roll out to your desired finished thickness.)",
        "Use cookie cutters to cut out desired shapes and transfer the cookies to an ungreased cookie sheet.",
        "Bake at 350°F (180°C) for 7–11 minutes, or until the centers are puffy and no longer glossy. Pull the cookies out of the oven before they start turning brown so they stay soft and chewy rather than dry.",
        "Royal Icing: In the bowl of a stand mixer or large mixing bowl, beat egg whites (3) on medium-low speed until frothy, about 1 minute.",
        "With the mixer on low speed, slowly add in confectioners’ sugar (1 lb / 450g) and vanilla extract (1 tsp).",
        "Once fully incorporated, increase speed to medium-high and beat until stiff, shiny peaks form.",
        "Divide icing among small bowls and dye with gel food coloring and adjust the texture with water (be careful to add it slowly as the texture changes quickly!). (Keep any icing that isn’t being immediately used covered with plastic wrap, as it dries out very quickly.)",
        "Transfer to piping bags, decorate the cooled cookies, and enjoy!"
      ],
      notes: "For extra safety when decorating with uncooked egg whites, you can use pasteurized egg whites.",
      signOff: ""
    },
    fr: {
      title: "Biscuits sablés & glaçage royal",
      subtitle: "",
      meta: "24 cookies - 3h",
      credit: "Cooking with Karli & Preppy Kitchen",
      imgAlt: "Biscuits sablés décorés au glaçage royal",
      pan: "Plaque de cuisson non graissée",
      bakeTime: "7–11 min à 180 °C (350 °F)",
      servings: 24,
      servingsText: "Environ 24 biscuits",
      videoUrl: "https://www.instagram.com/reel/DhTGIxCOLZr/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://cookingwithkarli.com/perfect-sugar-cookie-recipe/#wprm-recipe-video-container-4886",
      sourceLabel: "Cooking with Karli — Recette de biscuits sablés",
      decoUrl: "https://preppykitchen.com/royal-icing/#recipe",
      decoLabel: "Preppy Kitchen — Recette de glaçage royal",
      ingredientGroups: [
        {
          heading: "Biscuits",
          items: [
            { name: "Beurre à température ambiante", amount: 222, unit: "g", us: "1 tasse" },
            { name: "Sucre en poudre", amount: 230, unit: "g", us: "1 tasse" },
            { name: "Extrait de vanille", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Œuf", amount: 1, unit: "" },
            { name: "Farine tout usage", amount: 456, unit: "g", us: "3 tasses" },
            { name: "Levure chimique", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Glaçage royal (ci-dessous)", amount: 1, unit: "fournée", us: "1 fournée" }
          ]
        },
        {
          heading: "Glaçage royal",
          items: [
            { name: "Blancs d’œufs", amount: 3, unit: "" },
            { name: "Sucre glace", amount: 450, unit: "g", us: "450 g" },
            { name: "Extrait de vanille", amount: 1, unit: "c. à café", us: "1 c. à café" }
          ]
        }
      ],
      instructions: [
        "Biscuits : Préchauffer le four à 180 °C (350 °F).",
        "Crémer le beurre (222 g) et le sucre (230 g) dans le bol d’un robot pâtissier pendant 2 minutes complètes.",
        "Racler les bords, ajouter la vanille (2 c. à café) et l’œuf (1), puis mélanger jusqu’à incorporation.",
        "Ajouter la farine (456 g) et la levure chimique (2 c. à café). Mélanger lentement au début, puis augmenter progressivement la vitesse jusqu’à ce que la pâte s’amalgame (texture type pâte à modeler). Ajouter un peu de farine ou d’eau si nécessaire pour obtenir une consistance souple et malléable.",
        "Étaler la pâte au rouleau sur une surface farinée sur une épaisseur de 0,6 à 1,2 cm, selon la taille de vos emporte-pièces. (Les biscuits ne gonflent pas et ne s’affinent pas à la cuisson : étalez-les directement à l’épaisseur finale souhaitée.)",
        "Découper les formes à l’emporte-pièce et transférer les biscuits sur une plaque non graissée.",
        "Cuire à 180 °C (350 °F) pendant 7 à 11 minutes, ou jusqu’à ce que le centre soit gonflé et ne soit plus brillant. Sortir les biscuits avant qu’ils ne brunissent pour qu’ils restent moelleux plutôt que secs.",
        "Glaçage royal : Dans le bol d’un robot ou un grand saladier, battre les blancs d’œufs (3) à vitesse moyenne-basse jusqu’à ce qu’ils soient mousseux, environ 1 minute.",
        "À vitesse basse, incorporer lentement le sucre glace (450 g) et l’extrait de vanille (1 c. à café).",
        "Une fois bien incorporé, augmenter à vitesse moyenne-haute et battre jusqu’à formation de pics fermes et brillants.",
        "Répartir le glaçage dans de petits bols et colorer avec du colorant en gel et ajuster la texture avec de l'eau (attention, allez-y doucement car la texture change rapidement !). (Couvrir de film alimentaire tout glaçage non utilisé immédiatement car il sèche très vite.)",
        "Transférer dans des poches à douille, décorer les biscuits refroidis et déguster !"
      ],
      notes: "Pour plus de sécurité avec les blancs d’œufs crus, vous pouvez utiliser des blancs d’œufs pasteurisés.",
      signOff: ""
    }
  },
  
  {
    id: "red-velvet-brownie",
    toolKey: "redVelvetBrownie",
    href: isFrench ? "recipe-fr.html?id=red-velvet-brownie" : "recipe.html?id=red-velvet-brownie",
    photo: "img/IMG_4170.jpeg",
    photoPosition: "50% 80%",
    baseUses: 1,
    categories: ["latest", "favorite"],
    tags: ["red velvet", "brownie", "cheesecake", "chocolate", "chocolat", "holiday", "fêtes"],
    en: {
      title: "Red Velvet Cheesecake Brownies",
      subtitle:
        "Perfect for the holiday season! Rich red velvet brownie swirled with a creamy cheesecake layer. Makes an 8×8-inch (20×20 cm) pan.",
      meta: "9 brownies - 45 min",
      credit: "Instagram Reel, itsaudreybakes",
      imgAlt:
        "Nine marbled chocolate and cheesecake brownie squares sliced on a wooden board next to a lit red candle",
      pan: "8×8-inch (20×20 cm) square pan",
      bakeTime: "35–45 min at 320°F (160°C)",
      servings: 9,
      servingsText: "9 brownies",
      videoUrl: "https://www.instagram.com/reel/DhGLUqVRjPd/",
      sourceUrl: "https://www.instagram.com/reel/DfXev4Evrml/",
      sourceLabel: "Instagram Reel, itsaudreybakes",
      notes: "- Wait for the brownies to cool completely before slicing. <br> - Store brownies in the fridge. <br> - Reheat slightly in the microwave before eating.",
      signOff: "Enjoy! ❤️✨",
      ingredientGroups: [
        {
          heading: "Brownie",
          items: [
            { name: "Melted unsalted butter", amount: 170, unit: "g", us: "¾ cup" },
            { name: "Granulated sugar", amount: 200, unit: "g", us: "1 cup" },
            { name: "Brown sugar (packed)", amount: 50, unit: "g", us: "¼ cup packed" },
            { name: "Eggs (room temperature)", amount: 2, unit: "" },
            { name: "Vanilla extract", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "White vinegar", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Unsweetened cocoa powder", amount: 25, unit: "g", us: "¼ cup" },
            { name: "Red gel food colouring", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Salt", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "All-purpose flour", amount: 125, unit: "g", us: "1 cup" }
          ]
        },
        {
          heading: "Cheesecake Layer",
          items: [
            { name: "Cream cheese (room temperature)", amount: 225, unit: "g", us: "8 oz" },
            { name: "Sugar", amount: 50, unit: "g", us: "¼ cup" },
            { name: "Vanilla extract", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Sour cream", amount: 1, unit: "tbsp", us: "1 tbsp" },
            { name: "Egg (room temperature)", amount: 1, unit: "" }
          ]
        }
      ],
      instructions: [
        "Preheat your oven to 320°F (160°C) and line an 8×8-inch (20×20 cm) square pan with parchment paper.",
        "<strong>Make the brownie batter:</strong> Whisk together the melted butter, granulated sugar, and brown sugar.",
        "Add the eggs, vanilla extract, and white vinegar, mixing until combined.",
        "Stir in the cocoa powder, red gel food colouring, salt, and flour until smooth.",
        "<strong>Make the cheesecake mixture:</strong> Beat the cream cheese and sugar until smooth.",
        "Mix in the vanilla extract, sour cream, and egg until creamy.",
        "<strong>Assemble:</strong> Spread most of the red velvet brownie batter into the prepared pan.",
        "Spoon and smooth the cheesecake mixture over the brownie layer.",
        "Drop spoonfuls of the remaining brownie batter on top and swirl gently with a toothpick or knife.",
        "Bake at 320°F (160°C) for 35–45 minutes."
      ]
    },
    fr: {
      title: "Brownies cheesecake red velvet",
      subtitle:
        "Parfait pour la saison des fêtes ! Un brownie red velvet fondant marbré d’une couche crémeuse de cheesecake. Pour un moule carré de 20×20 cm (8×8 po).",
      meta: "9 brownies - 45 min",
      credit: "Reel Instagram, itsaudreybakes",
      imgAlt:
        "Neuf carrés de brownie marbré au cheesecake coupés sur une planche en bois près d'une bougie rouge allumée",
      pan: "Moule carré 20×20 cm (8×8 po)",
      bakeTime: "35–45 min à 160°C (320°F)",
      servings: 9,
      servingsText: "9 brownies",
      videoUrl: "https://www.instagram.com/reel/DhGLUqVRjPd/",
      sourceUrl: "https://www.instagram.com/reel/DfXev4Evrml/",
      sourceLabel: "Reel Instagram, itsaudreybakes",
      notes: "- Attendez que les brownies soient complètement refroidis avant de les découper. <br> - Mettez les brownies au frigo pour les conserver un maximum. <br> - Avant d'en manger un réchauffez légèrement au micro-ondes.",
      signOff: "Régalez-vous ! ❤️✨",
      ingredientGroups: [
        {
          heading: "Brownie",
          items: [
            { name: "Beurre doux fondu", amount: 170, unit: "g", us: "¾ tasse" },
            { name: "Sucre en poudre", amount: 200, unit: "g", us: "1 tasse" },
            { name: "Cassonade (tassée)", amount: 50, unit: "g", us: "¼ tasse tassée" },
            { name: "Œufs (à température ambiante)", amount: 2, unit: "" },
            { name: "Extrait de vanille", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Vinaigre blanc", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Cacao en poudre non sucré", amount: 25, unit: "g", us: "¼ tasse" },
            { name: "Colorant rouge en gel", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Sel", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Farine tout usage", amount: 125, unit: "g", us: "1 tasse" }
          ]
        },
        {
          heading: "Couche cheesecake",
          items: [
            { name: "Cream cheese (à température ambiante)", amount: 225, unit: "g", us: "8 oz" },
            { name: "Sucre", amount: 50, unit: "g", us: "¼ tasse" },
            { name: "Extrait de vanille", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Crème aigre (sour cream)", amount: 1, unit: "c. à soupe", us: "1 c. à soupe" },
            { name: "Œuf (à température ambiante)", amount: 1, unit: "" }
          ]
        }
      ],
      instructions: [
        "Préchauffez le four à 160°C (320°F) et tapissez un moule carré de 20×20 cm (8×8 po) de papier sulfurisé.",
        "<strong>Préparez la pâte à brownie :</strong> Mélangez le beurre fondu, le sucre et la cassonade ensemble.",
        "Ajoutez les œufs, l’extrait de vanille et le vinaigre blanc. Mélangez bien.",
        "Ajoutez le cacao en poudre, le colorant rouge en gel, le sel et la farine. Mélangez jusqu’à obtenir une pâte homogène.",
        "<strong>Préparez la préparation cheesecake :</strong> Battez le cream cheese et le sucre jusqu’à obtenir une texture lisse.",
        "Ajoutez l’extrait de vanille, la crème aigre et l’œuf. Mélangez jusqu’à ce que le mélange soit crémeux.",
        "<strong>Assemblage :</strong> Versez la majeure partie de la pâte à brownie red velvet dans le moule chemisé.",
        "Étalez la préparation au cream cheese uniformément par-dessus.",
        "Ajoutez le reste de la pâte à brownie par petites touches et marbrez avec un cure-dent ou la pointe d’un couteau.",
        "Enfournez à 160°C pendant 35 à 45 minutes."
      ]
    }
  },

  {
    id: "chocolate-turkey-cupcakes",
    toolKey: "chocolateTurkeyCupcakes",
    href: isFrench
      ? "recipe-fr.html?id=chocolate-turkey-cupcakes"
      : "recipe.html?id=chocolate-turkey-cupcakes",
    photo: "img/IMG_3337.JPG",
    photoPosition: "50% 50%",
    photoScale: 1.50,
    baseUses: 0,
    categories: [],
    tags: [
      "chocolate",
      "chocolat",
      "cupcakes",
      "turkey",
      "dinde",
      "thanksgiving",
      "buttercream",
      "crème au beurre",
      "espresso"
    ],
    en: {
      title: "Chocolate Turkey Cupcakes",
      subtitle:
        "Tis the season 🤎🍁🍂 Delicious chocolate turkey cupcakes! Happy Thanksgiving! 🦃🧁",
      meta: "24 cupcakes - 2h",
      credit: "Add a Pinch & cakedbyrach",
      imgAlt: "Chocolate turkey cupcakes decorated for Thanksgiving",
      pan: "24-cup muffin tin lined with cupcake liners",
      bakeTime: "~15 min at 180°C (355°F)",
      servings: 24,
      servingsText: "24 cupcakes",
      videoUrl: "https://www.instagram.com/reel/DgId6ceuSud/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://addapinch.com/the-best-chocolate-cake-recipe-ever/",
      sourceLabel: "Add a Pinch — Chocolate cupcake recipe",
      decoUrl: "https://www.instagram.com/reel/DQrWM13kg-n/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      decoLabel: "Instagram Reel, cakedbyrach — Turkey decoration inspo",
      notes: "- Wait for the cupcakes to cool completely before decorating.<br> - Open the video links to see how to decorate like in the photo.",
      signOff: "Happy Thanksgiving! 🦃🧁🤎✨",
      ingredientGroups: [
        {
          heading: "Chocolate Cupcakes (24)",
          items: [
            { name: "All-purpose flour", amount: 250, unit: "g", us: "2 cups" },
            { name: "Granulated sugar", amount: 400, unit: "g", us: "2 cups" },
            { name: "Unsweetened cocoa powder", amount: 65, unit: "g", us: "¾ cup" },
            { name: "Baking powder", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Baking soda", amount: 1.5, unit: "tsp", us: "1 ½ tsp" },
            { name: "Salt", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Espresso powder", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Milk", amount: 240, unit: "g", us: "1 cup" },
            { name: "Vegetable oil", amount: 110, unit: "g", us: "½ cup" },
            { name: "Eggs", amount: 2, unit: "" },
            { name: "Vanilla extract", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Boiling water", amount: 240, unit: "g", us: "1 cup" }
          ]
        },
        {
          heading: "Buttercream",
          items: [
            { name: "Unsalted butter", amount: 200, unit: "g", us: "200g" },
            { name: "Powdered sugar", amount: 330, unit: "g", us: "330g" },
            { name: "Vanilla extract", amount: 1.5, unit: "tbsp", us: "1 ½ tbsp" },
            { name: "Hot water", amount: 60, unit: "g", us: "¼ cup" }
          ]
        }
      ],
      instructions: [
        "Mix your cocoa powder, espresso powder, and hot/boiling water in a bowl. Whisk until combined.",
        "Add sugar, eggs, vanilla, vegetable oil, and milk, and whisk until combined.",
        "Finally, mix in your flour, baking powder, and baking soda, but do not overmix!",
        "Bake for about 15 minutes at 180°C (355°F).",
        "When the cupcakes have cooled, make your buttercream: whisk your butter until light and fluffy.",
        "While you’re doing that, dissolve your powdered sugar in the hot water.",
        "Add your dissolved sugar mixture and vanilla into your butter and whisk for about 5 minutes, then decorate your turkey cupcakes."
      ]
    },
    fr: {
      title: "Cupcakes chocolat dinde de Thanksgiving",
      subtitle:
        "C’est la saison 🤎🍁🍂 De délicieux cupcakes au chocolat en mode dinde ! Joyeux Thanksgiving ! 🦃🧁",
      meta: "24 cupcakes - 2h",
      credit: "Add a Pinch & cakedbyrach",
      imgAlt: "Cupcakes au chocolat décorés en dinde pour Thanksgiving",
      pan: "Moule à 24 muffins chemisé de caissettes",
      bakeTime: "~15 min à 180°C (355°F)",
      servings: 24,
      servingsText: "24 cupcakes",
      videoUrl: "https://www.instagram.com/reel/DgId6ceuSud/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://addapinch.com/the-best-chocolate-cake-recipe-ever/",
      sourceLabel: "Add a Pinch — Recette de cupcakes au chocolat",
      decoUrl: "https://www.instagram.com/reel/DQrWM13kg-n/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      decoLabel: "Reel Instagram, cakedbyrach — Inspiration déco dinde",
      notes: "- Attendez que les cupcakes soient complètement refroidis avant de les décorer.<br> - Ouvrez les liens vidéos pour voir comment décorer comme sur la photo.",
      signOff: "Joyeux Thanksgiving ! 🦃🧁🤎✨",
      ingredientGroups: [
        {
          heading: "Cupcakes au chocolat (24)",
          items: [
            { name: "Farine tout usage", amount: 250, unit: "g", us: "2 tasses" },
            { name: "Sucre en poudre", amount: 400, unit: "g", us: "2 tasses" },
            { name: "Cacao en poudre non sucré", amount: 65, unit: "g", us: "¾ tasse" },
            { name: "Levure chimique", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Bicarbonate de soude", amount: 1.5, unit: "c. à café", us: "1 ½ c. à café" },
            { name: "Sel", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Café espresso en poudre", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Lait", amount: 240, unit: "g", us: "1 tasse" },
            { name: "Huile végétale", amount: 110, unit: "g", us: "½ tasse" },
            { name: "Œufs", amount: 2, unit: "" },
            { name: "Extrait de vanille", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Eau bouillante", amount: 240, unit: "g", us: "1 tasse" }
          ]
        },
        {
          heading: "Crème au beurre",
          items: [
            { name: "Beurre doux", amount: 200, unit: "g", us: "200g" },
            { name: "Sucre glace", amount: 330, unit: "g", us: "330g" },
            { name: "Extrait de vanille", amount: 1.5, unit: "c. à soupe", us: "1 ½ c. à soupe" },
            { name: "Eau chaude", amount: 60, unit: "g", us: "¼ tasse" }
          ]
        }
      ],
      instructions: [
        "Mélangez le cacao en poudre, le café espresso en poudre et l’eau chaude/bouillante dans un bol. Fouettez jusqu’à ce que le mélange soit homogène.",
        "Ajoutez le sucre, les œufs, la vanille, l’huile végétale et le lait, puis fouettez jusqu’à incorporation.",
        "Enfin, incorporez la farine, la levure chimique et le bicarbonate de soude sans trop mélanger !",
        "Faites cuire environ 15 minutes à 180°C (355°F).",
        "Une fois les cupcakes refroidis, préparez la crème au beurre : fouettez le beurre jusqu’à ce qu’il soit léger et aérien.",
        "Pendant ce temps, dissolvez le sucre glace dans l’eau chaude.",
        "Ajoutez le mélange sucré dissous et la vanille au beurre et fouettez environ 5 minutes, puis décorez vos cupcakes."
      ]
    }
  },

  {
    id: "coffee-caramel-mocha-cupcakes",
    toolKey: "coffeeCaramelMochaCupcakes",
    href: isFrench ? "recipe-fr.html?id=coffee-caramel-mocha-cupcakes" : "recipe.html?id=coffee-caramel-mocha-cupcakes",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_0925.JPG",
    photoPosition: "20% 80%",
    photoScale: 1.10,
    tags: [
      "baking",
      "baker",
      "recipe",
      "cupcake",
      "cupcakes",
      "coffee",
      "café",
      "caramel",
      "buttercream",
      "crème au beurre",
      "chocolate",
      "chocolat",
      "mocha",
      "moka",
      "dessert"
    ],
    en: {
      title: "Coffee Caramel Mocha Cupcakes",
      subtitle: "",
      meta: "12 cupcakes - 2h",
      credit: "Julie Marie Eats",
      imgAlt: "Coffee cupcakes with salted caramel and mocha buttercream",
      pan: "12-cup cupcake tray with liners",
      bakeTime: "20–23 min at 160°C (320°F)",
      servings: 12,
      servingsText: "12 cupcakes",
      videoUrl: "https://www.instagram.com/reel/DdzAE6huRld/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://juliemarieeats.com/coffee-cupcakes/",
      sourceLabel: "Julie Marie Eats — Coffee cupcakes recipe",
      decoUrl: "",
      decoLabel: "",
      ingredientGroups: [
        {
          heading: "Coffee Cupcakes",
          items: [
            { name: "Hot water", amount: 120, unit: "g", us: "½ cup" },
            { name: "Instant coffee", amount: 1, unit: "tbsp", us: "1 tbsp" },
            { name: "Granulated sugar", amount: 200, unit: "g", us: "1 cup" },
            { name: "All-purpose flour", amount: 220, unit: "g", us: "1 ¾ cups" },
            { name: "Baking powder", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Baking soda", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Salt", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Greek yogurt (or 14–18% sour cream)", amount: 120, unit: "g", us: "½ cup" },
            { name: "Vegetable oil", amount: 75, unit: "g", us: "⅓ cup" },
            { name: "Large eggs, room temperature", amount: 2, unit: "" },
            { name: "Vanilla extract", amount: 1.5, unit: "tsp", us: "1 ½ tsp" }
          ]
        },
        {
          heading: "Salted Caramel",
          items: [
            { name: "Granulated sugar", amount: 100, unit: "g", us: "½ cup" },
            { name: "Butter", amount: 85, unit: "g", us: "6 tbsp" },
            { name: "Heavy cream", amount: 120, unit: "g", us: "½ cup" },
            { name: "Salt", amount: 0.5, unit: "tbsp", us: "½ tbsp" }
          ]
        },
        {
          heading: "Mocha Buttercream",
          items: [
            { name: "Butter, room temperature", amount: 200, unit: "g", us: "14 tbsp" },
            { name: "Powdered sugar", amount: 360, unit: "g", us: "3 cups" },
            { name: "Brewed coffee, cooled", amount: 6, unit: "tbsp", us: "6–7 tbsp" },
            { name: "Cocoa powder (dissolved in coffee)", amount: 5, unit: "tbsp", us: "5 tbsp" }
          ]
        }
      ],
      instructions: [
        "Cupcakes: Preheat the oven to 160°C (320°F) conventional and line a 12-cup cupcake tray with 12 liners.",
        "Start by dissolving the instant coffee (1 tbsp) in hot water (½ cup) so it can cool slightly while you prepare the other ingredients.",
        "In a large bowl, stir together the dry ingredients: granulated sugar, flour, baking powder, baking soda, and salt.",
        "In another bowl, whisk together the wet ingredients—Greek yogurt (or sour cream), vegetable oil, eggs, vanilla extract, and the cooled coffee—until combined (it may look slightly split, that's fine).",
        "Slowly pour the wet ingredients into the dry while gently stirring until no lumps remain.",
        "Divide the batter evenly among the 12 cupcake liners and bake for 20–23 minutes.",
        "Let the cupcakes cool in the pan for 5 minutes, then gently transfer to a wire rack to cool completely.",
        "Caramel: Prepare your caramel sauce with the sugar, butter, heavy cream, and salt, and let it cool before filling or drizzling.",
        "Mocha Buttercream: Dissolve the cocoa powder (5 tbsp) in the cooled coffee (6–7 tbsp) and set aside. Sift the powdered sugar.",
        "Beat the room-temperature butter (200g) with a paddle attachment or hand mixer on medium-high speed for 4 minutes. Scrape down the sides and mix 2 more minutes.",
        "Add the powdered sugar and the coffee-cocoa mixture in 2 parts, mixing on low speed until each addition is fully incorporated.",
        "Scrape down the bowl and give the buttercream a final mix until smooth.",
        "Transfer to a piping bag, pipe onto the cooled cupcakes, and enjoy! Optionally add a coffee bean or light dusting of instant coffee on top."
      ],
      notes: "Original recipe by Julie Marie Eats uses 14–18% sour cream and 4–5 tsp coffee with 1 ½ tsp espresso powder for a plain coffee buttercream. <br> This version swaps in Greek yogurt, adds a salted caramel element, and uses cocoa powder dissolved in coffee for a mocha buttercream.",
      signOff: "Enjoy!"
    },
    fr: {
      title: "Cupcakes café, caramel & moka",
      subtitle: "",
      meta: "12 cupcakes - 2h",
      credit: "Julie Marie Eats",
      imgAlt: "Cupcakes au café avec caramel au beurre salé et crème au beurre moka",
      pan: "Moule à 12 cupcakes avec caissettes",
      bakeTime: "20–23 min à 160 °C (320 °F)",
      servings: 12,
      servingsText: "12 cupcakes",
      videoUrl: "https://www.instagram.com/reel/DdzAE6huRld/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://juliemarieeats.com/coffee-cupcakes/",
      sourceLabel: "Julie Marie Eats — Recette de cupcakes au café",
      decoUrl: "",
      decoLabel: "",
      ingredientGroups: [
        {
          heading: "Cupcakes au café",
          items: [
            { name: "Eau chaude", amount: 120, unit: "g", us: "½ tasse" },
            { name: "Café soluble", amount: 1, unit: "c. à soupe", us: "1 c. à soupe" },
            { name: "Sucre en poudre", amount: 200, unit: "g", us: "1 tasse" },
            { name: "Farine tout usage", amount: 220, unit: "g", us: "1 ¾ tasse" },
            { name: "Levure chimique", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Bicarbonate de soude", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Sel", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Yaourt grec (ou crème aigre 14–18 %)", amount: 120, unit: "g", us: "½ tasse" },
            { name: "Huile végétale", amount: 75, unit: "g", us: "⅓ tasse" },
            { name: "Œufs (gros, temp. ambiante)", amount: 2, unit: "" },
            { name: "Extrait de vanille", amount: 1.5, unit: "c. à café", us: "1 ½ c. à café" }
          ]
        },
        {
          heading: "Caramel au beurre salé",
          items: [
            { name: "Sucre en poudre", amount: 100, unit: "g", us: "½ tasse" },
            { name: "Beurre", amount: 85, unit: "g", us: "6 c. à soupe" },
            { name: "Crème liquide entière", amount: 120, unit: "g", us: "½ tasse" },
            { name: "Sel", amount: 0.5, unit: "c. à soupe", us: "½ c. à soupe" }
          ]
        },
        {
          heading: "Crème au beurre moka",
          items: [
            { name: "Beurre à température ambiante", amount: 200, unit: "g", us: "14 c. à soupe" },
            { name: "Sucre glace", amount: 360, unit: "g", us: "3 tasses" },
            { name: "Café infusé refroidi", amount: 6, unit: "c. à soupe", us: "6–7 c. à soupe" },
            { name: "Cacao en poudre (dissous dans le café)", amount: 5, unit: "c. à soupe", us: "5 c. à soupe" }
          ]
        }
      ],
      instructions: [
        "Cupcakes : Préchauffer le four à 160 °C (320 °F) en chaleur traditionnelle et garnir un moule de 12 caissettes.",
        "Dissoudre le café soluble (1 c. à soupe) dans l’eau chaude (½ tasse / 120 g) et laisser tiédir pendant la préparation.",
        "Dans un grand saladier, mélanger les ingrédients secs : sucre, farine, levure chimique, bicarbonate et sel.",
        "Dans un autre bol, fouetter les ingrédients liquides : yaourt grec (ou crème aigre), huile végétale, œufs, vanille et le café tiédi (le mélange peut sembler légèrement tranché, c’est normal).",
        "Verser lentement les liquides sur les secs en mélangeant doucement jusqu’à ce qu’il n’y ait plus de grumeaux.",
        "Répartir la pâte dans les 12 caissettes et cuire pendant 20 à 23 minutes.",
        "Laisser reposer 5 minutes dans le moule, puis démouler délicatement et laisser refroidir complètement sur une grille.",
        "Caramel : Préparer le caramel avec le sucre, le beurre, la crème liquide et le sel, puis laisser refroidir avant d’utiliser.",
        "Crème au beurre moka : Dissoudre le cacao en poudre (5 c. à soupe) dans le café refroidi (6–7 c. à soupe) et réserver. Tamiser le sucre glace.",
        "Battre le beurre à température ambiante (200 g) au batteur ou au robot (feuille) à vitesse moyenne-haute pendant 4 minutes. Racler les bords et battre encore 2 minutes.",
        "Ajouter le sucre glace et le mélange café-cacao en 2 fois, en fouettant à vitesse basse jusqu’à incorporation complète.",
        "Racler les bords et donner un dernier coup de batteur pour lisser la crème.",
        "Transférer dans une poche à douille, pocher sur les cupcakes refroidis et déguster ! Décorer éventuellement d’un grain de café ou d’un voile de café soluble."
      ],
      notes: "La recette originale de Julie Marie Eats utilise de la crème aigre 14–18 % et une crème au beurre au café (4–5 c. à café de café + 1 ½ c. à café d’espresso en poudre). <br> Cette version utilise du yaourt grec, ajoute un caramel salé et transforme le glaçage en crème au beurre moka.",
      signOff: "Bon appétit !"
    }
  },
  
  {
    id: "brownie-cookies",
    toolKey: "brownieCookies",
    href: isFrench ? "recipe-fr.html?id=brownie-cookies" : "recipe.html?id=brownie-cookies",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_2084 2.JPG",
    photoPosition: "50% 30%",
    photoScale: 1.10,
    tags: [
      "brownie",
      "cookie",
      "cookies",
      "chocolate",
      "chocolat",
      "recipe",
      "perfect brownie",
      "brookies",
      "baking",
      "fudgy"
    ],
    en: {
      title: "Brownie Cookies",
      subtitle: "",
      meta: "12 cookies - 45min",
      credit: "Rich and Delish",
      imgAlt: "Fudgy brownie cookies with shiny crackled tops",
      pan: "Parchment-lined baking sheet",
      bakeTime: "10–12 min at 180°C (350°F)",
      servings: 12,
      servingsText: "About 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DevihfFsoxQ/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://richanddelish.com/brownie-cookies/",
      sourceLabel: "Rich and Delish — Brownie cookies recipe",
      decoUrl: "",
      decoLabel: "",
      ingredientGroups: [
        {
          heading: "Brownie Cookies",
          items: [
            { name: "All-purpose flour", amount: 150, unit: "g", us: "1 ¼ cups" },
            { name: "Cocoa powder", amount: 20, unit: "g", us: "3 tbsp" },
            { name: "Salt", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Baking powder", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Butter", amount: 115, unit: "g", us: "½ cup" },
            { name: "Dark chocolate (60–70% cocoa)", amount: 200, unit: "g", us: "7 oz" },
            { name: "Eggs", amount: 2, unit: "" },
            { name: "Granulated sugar", amount: 100, unit: "g", us: "½ cup" },
            { name: "Brown sugar", amount: 100, unit: "g", us: "½ cup" }
          ]
        }
      ],
      instructions: [
        "Prep: Preheat your oven to 180°C (350°F) and line a baking sheet with parchment paper. Have everything ready before you start, since the batter needs to go into the oven as soon as it is mixed.",
        "Dry Ingredients: In a medium bowl, whisk together the flour, cocoa powder, and baking powder.",
        "Melt: Melt the butter and dark chocolate together in the microwave in short bursts, or over a pot of simmering water, stirring until smooth. Keep it warm; there is no need to let it cool.",
        "Whip the Eggs: In a large bowl, beat the eggs, salt, brown sugar, and granulated sugar with an electric hand mixer for exactly 4 minutes, until pale, thick, and almost doubled in volume.",
        "Add the Chocolate: Pour in the warm chocolate mixture and beat for about 30 seconds, just until combined.",
        "Fold in the Dry Ingredients: Sift the dry ingredients into the bowl and mix only until no streaks of flour remain.",
        "Scoop Right Away: Immediately scoop the batter onto the baking sheet, leaving about 7.5 cm (3 inches) between each cookie.",
        "Bake: Bake for 10 to 12 minutes, until the tops are shiny and crackled and the edges are set.",
        "Cool: Let the cookies rest on the baking sheet for 5 minutes, then move them to a wire rack. Sprinkle with flaky salt if you like."
      ],
      notes: "- Don't rest the batter—scoop and bake immediately so the cookies keep their shiny, crackly top. <br> - Scoop all the batter at once and bake both trays on the upper and lower middle racks, swapping halfway. <br> - Use a chopped dark chocolate bar with 60–70% cocoa for the best texture. <br> - For smaller cookies (1 tbsp scoops), bake 8–9 minutes; for larger cookies (3 tbsp scoops), bake 13–15 minutes. <br> - Store in an airtight container at room temperature for up to 5 days (avoid the fridge, which makes them hard).",
      signOff: ""
    },
    fr: {
      title: "Cookies façon brownie",
      subtitle: "",
      meta: "12 cookies - 45min",
      credit: "Rich and Delish",
      imgAlt: "Cookies façon brownie fondants au dessus brillant et craquelé",
      pan: "Plaque de cuisson recouverte de papier sulfurisé",
      bakeTime: "10–12 min à 180 °C (350 °F)",
      servings: 12,
      servingsText: "Environ 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DevihfFsoxQ/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://richanddelish.com/brownie-cookies/",
      sourceLabel: "Rich and Delish — Recette de cookies façon brownie",
      decoUrl: "",
      decoLabel: "",
      ingredientGroups: [
        {
          heading: "Cookies façon brownie",
          items: [
            { name: "Farine tout usage", amount: 150, unit: "g", us: "1 ¼ tasse" },
            { name: "Cacao en poudre", amount: 20, unit: "g", us: "3 c. à soupe" },
            { name: "Sel", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Levure chimique", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Beurre", amount: 115, unit: "g", us: "½ tasse" },
            { name: "Chocolat noir (60–70 % cacao)", amount: 200, unit: "g", us: "200 g" },
            { name: "Œufs", amount: 2, unit: "" },
            { name: "Sucre blanc", amount: 100, unit: "g", us: "½ tasse" },
            { name: "Sucre roux / cassonade", amount: 100, unit: "g", us: "½ tasse" }
          ]
        }
      ],
      instructions: [
        "Préparation : Préchauffer le four à 180 °C (350 °F) et recouvrir une plaque de cuisson de papier sulfurisé. Tout préparer à l’avance car la pâte doit être enfournée dès qu’elle est mélangée.",
        "Ingrédients secs : Dans un bol moyen, fouetter ensemble la farine, le cacao en poudre et la levure chimique.",
        "Faire fondre : Faire fondre le beurre et le chocolat noir ensemble au micro-ondes par courtes impulsions ou au bain-marie, en remuant jusqu’à ce que le mélange soit lisse. Garder tiède, il n’est pas nécessaire de laisser refroidir.",
        "Battre les œufs : Dans un grand saladier, battre les œufs, le sel, le sucre roux et le sucre blanc au batteur électrique pendant exactement 4 minutes, jusqu’à ce que le mélange soit pâle, épais et presque doublé de volume.",
        "Ajouter le chocolat : Verser le mélange de chocolat chaud et battre environ 30 secondes, juste jusqu’à incorporation.",
        "Incorporer les ingrédients secs : Tamiser les ingrédients secs dans le saladier et mélanger juste jusqu’à ce qu’il n’y ait plus de traces de farine.",
        "Former immédiatement : Déposer aussitôt des tas de pâte sur la plaque en laissant environ 7,5 cm d’espace entre chaque cookie.",
        "Cuisson : Cuire 10 à 12 minutes, jusqu’à ce que le dessus soit brillant et craquelé et les bords pris.",
        "Refroidissement : Laisser reposer les cookies 5 minutes sur la plaque, puis les transférer sur une grille. Parsemer de fleur de sel si souhaité."
      ],
      notes: "- Ne laissez pas reposer la pâte : formez et enfournez immédiatement pour conserver le dessus brillant et craquelé. <br> - Vous pouvez cuire deux plaques en même temps sur les grilles du haut et du bas en les inversant à mi-cuisson. <br> - Utilisez du chocolat noir en tablette haché (60–70 % cacao) pour une meilleure texture. <br> - Pour des petits cookies (1 c. à soupe), cuire 8–9 min ; pour des grands (3 c. à soupe), cuire 13–15 min. <br>- Conservation : jusqu’à 5 jours dans une boîte hermétique à température ambiante (éviter le frigo, qui les durcit).",
      signOff: ""
    }
  },

  {
    id: "mini-fig-tarts",
    toolKey: "miniFigTarts",
    href: isFrench
      ? "recipe-fr.html?id=mini-fig-tarts"
      : "recipe.html?id=mini-fig-tarts",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_1840.jpg",
    photoPosition: "50% 50%",
    photoScale: 1,
    tags: [
      "tart",
      "tarts",
      "tartelettes",
      "fig",
      "figs",
      "figue",
      "figues",
      "pâte sucrée",
      "almond cream",
      "crème d'amande",
      "honey",
      "miel",
      "dessert",
      "baking"
    ],
    en: {
      title: "Mini Fig Tarts",
      subtitle:
        "Crisp pâte sucrée tartlets filled with almond cream and fig jam, topped with halved mini figs arranged like a flower and glazed with honey.",
      meta: "8 tarts - 2h",
      credit: "Empreinte Sucrée & Ma Pâtisserie",
      imgAlt: "Mini fig tarts with halved figs arranged like a flower and glazed with honey",
      pan: "Mini tart rings/molds (about 12 small tartlets from the pâte sucrée batch)",
      bakeTime: "170°C (340°F) convection — 10–15 min before re-baking with almond cream (or 15–20 min if not re-baked)",
      servings: 8,
      servingsText: "About 8 mini tarts",
      videoUrl: "https://www.instagram.com/p/DfkUbADjl0m/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://empreintesucree.fr/pate-sucree/",
      sourceLabel: "Empreinte Sucrée — Pâte sucrée",
      decoUrl: "https://mapatisserie.fr/recette/cremes/recette-creme-amande/",
      decoLabel: "Almond cream",
      notes:
        "- The pâte sucrée batch makes about two 26 cm tarts or 12 small tartlets (extra dough can be wrapped and frozen).<br>- Filling quantities were eyeballed to taste (“measured with love”) alongside a half batch of almond cream and a quick fig jam made with 2 tbsp honey and 2–3 tbsp water.<br>- Top the arranged halved figs with a little honey right before serving for a glossy finish.",
      signOff: "Enjoy! 🍯🤎",
      ingredientGroups: [
        {
          heading: "Pâte Sucrée",
          items: [
            { name: "Butter", amount: 150, unit: "g", us: "5.3 oz" },
            { name: "Powdered sugar", amount: 95, unit: "g", us: "¾ cup" },
            { name: "Almond flour (or hazelnut flour)", amount: 30, unit: "g", us: "⅓ cup" },
            { name: "Egg (1 whole egg)", amount: 60, unit: "g", us: "1 large" },
            { name: "Salt (2 pinches)", amount: 2, unit: "pinches", us: "2 pinches" },
            { name: "All-purpose flour (preferably T55)", amount: 250, unit: "g", us: "2 cups" }
          ]
        },
        {
          heading: "Almond Cream",
          items: [
            { name: "Almond flour", amount: 37.5, unit: "g", us: "⅓ cup + 1 tsp" },
            { name: "Powdered sugar", amount: 37.5, unit: "g", us: "⅓ cup" },
            { name: "Unsalted butter (82% fat), softened", amount: 25, unit: "g", us: "1.75 tbsp" },
            { name: "Whole egg (half of a small ~45g egg)", amount: 0.5, unit: "egg", us: "½ small (~22.5g)" },
            { name: "Amber rum (optional)", amount: 0.5, unit: "tbsp", us: "½ tbsp" },
            { name: "Vanilla bean (or extract)", amount: 0.5, unit: "pod", us: "½ pod" }
          ]
        },
        {
          heading: "Fig Jam & Decoration (Adjust to Taste)",
          items: [
            { name: "Fresh figs (for jam, ~8–10 mini or 5–6 regular)", amount: 225, unit: "g", us: "8 oz" },
            { name: "Honey (for jam)", amount: 2, unit: "tbsp", us: "2 tbsp" },
            { name: "Water (for jam)", amount: 2.5, unit: "tbsp", us: "2–3 tbsp" },
            { name: "Mini figs, cut in half (4 per tart)", amount: 32, unit: "figs", us: "4 figs/tart" },
            { name: "Honey (to brush/top for shine)", amount: 1, unit: "drizzle", us: "to taste" }
          ]
        }
      ],
      instructions: [
        "<strong>Pâte sucrée:</strong> With a stand mixer fitted with the paddle attachment, mix the butter until soft (or use room-temperature butter).",
        "Add the powdered sugar, almond flour, egg, and salt, and mix on medium speed until smooth and homogeneous.",
        "Add the flour and mix on low speed just until incorporated—stop as soon as it comes together without overworking so the dough doesn't become crumbly or shrink.",
        "Roll the dough between two sheets of parchment or silicone to 2–3 mm thick without adding extra flour, then chill for at least 1 hour (or chill wrapped dough for at least 2 hours before rolling).",
        "Line your tartlet molds/rings on a perforated mat or parchment, chill in the fridge (ideally up to 24 hours to prevent shrinking), and preheat the oven to 170°C (340°F) convection.",
        "Blind-bake/par-bake for 10–15 minutes if filling with almond cream and baking again (or 15–20 minutes if not re-baking). Optionally trim rough edges against a sieve/strainer and brush with egg yolk + splash of cream/water for 5 minutes at 170°C.",
        "<strong>Almond cream:</strong> Optionally toast the 37.5g almond flour at 140°C (285°F) for 20 minutes and cool completely.",
        "Mix the 37.5g almond flour, 37.5g powdered sugar, and 25g softened butter on low speed (or by hand) until smooth without whipping air into it.",
        "Mix in half of a small beaten egg (~22.5g) just until absorbed, then add the optional ½ tbsp amber rum and ½ vanilla pod seeds/extract on low speed until smooth; chill until needed.",
        "<strong>Fig jam & assembly:</strong> Simmer figs with 2 tbsp honey and 2–3 tbsp water until jammy, then let cool.",
        "Fill the tartlet shells with almond cream and bake until set and golden, then spoon on the fig jam.",
        "Arrange 4 mini figs (cut in half) per tartlet in a flower pattern and finish with a touch of honey for shine."
      ]
    },
    fr: {
      title: "Tartelettes aux figues",
      subtitle:
        "Des tartelettes à la pâte sucrée croustillante garnies de crème d’amande et de confiture de figues, décorées de demi-figues en rosace et d’un filet de miel.",
      meta: "8 tartelettes - 2h",
      credit: "Empreinte Sucrée & Ma Pâtisserie",
      imgAlt: "Mini tartelettes aux figues décorées de demi-figues en rosace et brillantes au miel",
      pan: "Cercles ou moules à tartelettes (environ 12 petites tartelettes avec la pâte)",
      bakeTime: "170°C chaleur tournante — 10–15 min avant recuisson avec crème d’amande (ou 15–20 min sans recuisson)",
      servings: 8,
      servingsText: "Environ 8 tartelettes",
      videoUrl: "https://www.instagram.com/p/DfkUbADjl0m/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://empreintesucree.fr/pate-sucree/",
      sourceLabel: "Empreinte Sucrée — Pâte sucrée",
      decoUrl: "https://mapatisserie.fr/recette/cremes/recette-creme-amande/",
      decoLabel: "Crème d’amande",
      notes:
        "- La recette de pâte sucrée permet de faire environ deux tartes de 26 cm ou 12 petites tartelettes (le reste peut être congelé).<br>- Garnitures ajustées au feeling (« à l’amour ») avec une demi-recette de crème d’amande et une compotée/confiture express de figues (~225 g de figues fraîches, 2 c. à soupe de miel et 2–3 c. à soupe d’eau).<br>- Ajoutez un peu de miel sur les figues à la fin pour les faire briller.",
      signOff: "Régalez-vous ! 🍯🤎",
      ingredientGroups: [
        {
          heading: "Pâte sucrée",
          items: [
            { name: "Beurre", amount: 150, unit: "g", us: "150 g" },
            { name: "Sucre glace", amount: 95, unit: "g", us: "95 g" },
            { name: "Poudre d’amandes (ou de noisettes)", amount: 30, unit: "g", us: "30 g" },
            { name: "Œuf (1 œuf entier)", amount: 60, unit: "g", us: "1 œuf" },
            { name: "Sel (2 pincées)", amount: 2, unit: "pinches", us: "2 pincées" },
            { name: "Farine (de préférence type 55)", amount: 250, unit: "g", us: "250 g" }
          ]
        },
        {
          heading: "Crème d’amande",
          items: [
            { name: "Poudre d’amande", amount: 37.5, unit: "g", us: "37,5 g" },
            { name: "Sucre glace", amount: 37.5, unit: "g", us: "37,5 g" },
            { name: "Beurre doux 82 % M.G. (ramolli)", amount: 25, unit: "g", us: "25 g" },
            { name: "Œuf entier (la moitié d’un petit œuf ~45 g)", amount: 0.5, unit: "œuf", us: "½ petit (~22,5 g)" },
            { name: "Rhum ambré (facultatif)", amount: 0.5, unit: "c. à soupe", us: "½ c. à soupe" },
            { name: "Gousse de vanille (ou extrait)", amount: 0.5, unit: "gousse", us: "½ gousse" }
          ]
        },
        {
          heading: "Confiture de figues & décor",
          items: [
            { name: "Figues fraîches (pour la confiture, ~8–10 mini ou 5–6 moyennes)", amount: 225, unit: "g", us: "225 g" },
            { name: "Miel (pour la confiture)", amount: 2, unit: "c. à soupe", us: "2 c. à soupe" },
            { name: "Eau (pour la confiture)", amount: 2.5, unit: "c. à soupe", us: "2–3 c. à soupe" },
            { name: "Mini figues coupées en deux (4 par tartelette)", amount: 32, unit: "figues", us: "4 figues/tartelette" },
            { name: "Miel (pour faire briller)", amount: 1, unit: "filet", us: "un filet" }
          ]
        }
      ],
      instructions: [
        "<strong>Pâte sucrée :</strong> Dans le bol du robot muni de la feuille, assouplissez le beurre (ou utilisez du beurre à température ambiante).",
        "Ajoutez le sucre glace, la poudre d’amandes, l’œuf et le sel, puis mélangez à vitesse moyenne jusqu’à ce que le mélange soit homogène.",
        "Ajoutez la farine et pétrissez à vitesse lente en arrêtant dès qu’elle est incorporée, sans trop travailler la pâte afin qu’elle reste friable comme il faut et ne se rétracte pas.",
        "Étalez la pâte entre deux feuilles de papier cuisson ou de silicone sur 2–3 mm d’épaisseur sans ajouter de farine, puis réservez au réfrigérateur au moins 1 heure (ou 2 heures filmée avant d’étaler).",
        "Foncez vos cercles ou moules sur tapis perforé ou papier cuisson, laissez reposer au frais (idéalement 24 h pour limiter la rétractation) et préchauffez le four à 170°C en chaleur tournante.",
        "Précuisez 10–15 minutes si vous garnissez ensuite de crème d’amande à recuire (ou 15–20 minutes si la pâte ne repasse pas au four). Optionnel : lissez sur un tamis et dorez au jaune d’œuf + un peu de crème/eau 5 minutes à 170°C.",
        "<strong>Crème d’amande (demi-recette) :</strong> Optionnel : torréfiez les 37,5 g de poudre d’amande 20 min à 140°C et laissez refroidir complètement.",
        "Mélangez 37,5 g de poudre d’amande, 37,5 g de sucre glace et 25 g de beurre pommade à vitesse lente (ou au fouet) jusqu’à obtenir un mélange homogène sans incorporer d’air.",
        "Incorporez la moitié d’un petit œuf battu (~22,5 g) juste assez pour qu’il soit absorbé, puis ajoutez ½ c. à soupe de rhum ambré (facultatif) et les graines/extrait d’une ½ gousse de vanille à vitesse lente jusqu’à ce que la crème soit lisse ; réservez au frais.",
        "<strong>Confiture de figues & montage :</strong> Faites compoter les 225 g de figues avec 2 c. à soupe de miel et 2–3 c. à soupe d’eau façon confiture, puis laissez refroidir.",
        "Garnissez les fonds de crème d’amande et enfournez jusqu’à cuisson, puis ajoutez la confiture de figues.",
        "Disposez 4 mini figues coupées en deux par tartelette en forme de fleur et terminez par un peu de miel pour la brillance."
      ]
    }
  },

  {
    id: "biscoff-cookies",
    toolKey: "biscoffCookies",
    href: isFrench
      ? "recipe-fr.html?id=biscoff-cookies"
      : "recipe.html?id=biscoff-cookies",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_4167.jpeg",
    photoPosition: "50% 60%",
    photoScale: 1,
    tags: [
      "cookie",
      "cookies",
      "biscoff",
      "lotus",
      "brown butter",
      "beurre noisette",
      "white chocolate",
      "chocolat blanc",
      "baking",
      "dessert"
    ],
    en: {
      title: "Biscoff Cookies",
      subtitle:
        "Brown butter cookies swirled with creamy Biscoff spread, crushed Biscoff cookies, and white chocolate chips.",
      meta: "12 cookies - Chill 3h - 4h",
      credit: "Adapted from microbakerygirl's cookie base",
      imgAlt: "Biscoff cookies made with brown butter, crushed Biscoff, and white chocolate chips",
      pan: "Parchment-lined baking sheet",
      bakeTime: "350°F (170–175°C) until edges are set and centers look slightly soft",
      servings: 12,
      servingsText: "About 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DcbZ6vjuUSV/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://www.instagram.com/microbakerygirl?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==",
      sourceLabel: "microbakerygirl (Instagram) — Adapted cookie base",
      decoUrl: "",
      decoLabel: "",
      notes:
        "- Adapted from a paid cookie base by microbakerygirl and reworked with brown butter, creamy Biscoff, crushed Biscoff cookies, and white chocolate chips.<br>- Let the brown butter cool slightly so it doesn't melt the Biscoff spread or mix-ins too quickly.<br>- Optional: reshape warm cookies gently with a round cutter right out of the oven for neat edges.",
      signOff: "Enjoy! 🤎🍪✨",
      ingredientGroups: [
        {
          heading: "Biscoff Cookies",
          items: [
            { name: "Brown butter", amount: 250, unit: "g", us: "250g" },
            { name: "Brown sugar", amount: 150, unit: "g", us: "¾ cup" },
            { name: "Granulated sugar", amount: 50, unit: "g", us: "¼ cup" },
            { name: "1 egg + 1 egg yolk", amount: "", unit: "", us: "" },
            { name: "Creamy Biscoff spread", amount: 2, unit: "tbsp", us: "2 tbsp" },
            { name: "Vanilla extract", amount: 1, unit: "tbsp", us: "1 tbsp" },
            { name: "All-purpose flour", amount: 360, unit: "g", us: "3 cups" },
            { name: "Baking soda", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Cornstarch", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Salt", amount: 0.5, unit: "tsp", us: "½ tsp" },
            { name: "Crushed Biscoff cookies", amount: 40, unit: "g", us: "⅓ cup" },
            { name: "White chocolate chips", amount: 60, unit: "g", us: "⅓ cup" }
          ]
        }
      ],
      instructions: [
        "Brown the butter (250g) in a saucepan over medium heat until nutty and golden with browned milk solids, then let it cool slightly.",
        "In a bowl, whisk together the flour, baking soda, cornstarch, and salt.",
        "In another bowl, mix the cooled brown butter with the brown sugar and granulated sugar until combined.",
        "Stir in the whole egg, egg yolk, creamy Biscoff spread, and vanilla extract until smooth.",
        "Gently mix the dry ingredients into the wet mixture just until no dry flour remains.",
        "Fold in the crushed Biscoff cookies and white chocolate chips.",
        "Scoop dough balls onto a parchment-lined baking sheet.",
        "Chill for at least 3 hours (optional but recommended for better flavor and texture).",
        "Bake at 350°F (170–175°C) until the edges set while the centers stay soft, then let cool on the pan before moving to a rack.",
        "Melt some extra Biscoff spread and drizzle over the cooled cookies and add broken biscoff on top for a finishing touch, if desired."
      ]
    },
    fr: {
      title: "Cookies au Biscoff",
      subtitle:
        "Des cookies au beurre noisette garnis de pâte à tartiner Biscoff crémeuse, de biscuits Biscoff concassés et de pépites de chocolat blanc.",
      meta: "12 cookies - repos 3h - 4h",
      credit: "Adapté de la base de cookies de microbakerygirl",
      imgAlt: "Cookies au Biscoff préparés avec du beurre noisette, du Biscoff concassé et du chocolat blanc",
      pan: "Plaque recouverte de papier cuisson",
      bakeTime: "170–175°C (350°F) jusqu’à ce que les bords soient pris et le centre encore moelleux",
      servings: 12,
      servingsText: "Environ 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DcbZ6vjuUSV/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://www.instagram.com/microbakerygirl?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==",
      sourceLabel: "microbakerygirl (Instagram) — Base adaptée",
      decoUrl: "",
      decoLabel: "",
      notes:
        "- Adapté d’une base de cookies payante de microbakerygirl et modifié avec du beurre noisette, de la pâte à tartiner Biscoff, des biscuits Biscoff concassés et du chocolat blanc.<br>- Laissez tiédir le beurre noisette avant de l’utiliser pour éviter de trop faire fondre le Biscoff et les pépites.<br>- Astuce : vous pouvez passer délicatement un emporte-pièce rond autour des cookies tièdes à la sortie du four pour arrondir les bords.",
      signOff: "Régalez-vous ! 🤎🍪✨",
      ingredientGroups: [
        {
          heading: "Cookies au Biscoff",
          items: [
            { name: "Beurre noisette", amount: 250, unit: "g", us: "250 g" },
            { name: "Cassonade", amount: 150, unit: "g", us: "150 g" },
            { name: "Sucre en poudre", amount: 50, unit: "g", us: "50 g" },
            { name: "1 œuf + 1 jaune d’œuf", amount: "", unit: "", us: "" },
            { name: "Pâte à tartiner Biscoff crémeuse", amount: 2, unit: "c. à soupe", us: "2 c. à soupe" },
            { name: "Extrait de vanille", amount: 1, unit: "c. à soupe", us: "1 c. à soupe" },
            { name: "Farine tout usage", amount: 360, unit: "g", us: "360 g" },
            { name: "Bicarbonate de soude", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Fécule de maïs", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Sel", amount: 0.5, unit: "c. à café", us: "½ c. à café" },
            { name: "Biscuits Biscoff concassés", amount: 40, unit: "g", us: "40 g" },
            { name: "Pépites de chocolat blanc", amount: 60, unit: "g", us: "60 g" }
          ]
        }
      ],
      instructions: [
        "Faites cuire le beurre (250 g) dans une casserole à feu moyen jusqu’à obtenir un beurre noisette bien doré à l’odeur de noisette, puis laissez-le tiédir légèrement.",
        "Dans un bol, mélangez la farine, le bicarbonate de soude, la fécule de maïs et le sel.",
        "Dans un autre saladier, mélangez le beurre noisette tiédi avec la cassonade et le sucre en poudre.",
        "Incorporez l’œuf entier, le jaune d’œuf, la pâte à tartiner Biscoff et l’extrait de vanille jusqu’à ce que le mélange soit lisse.",
        "Ajoutez les ingrédients secs aux ingrédients humides et mélangez juste assez pour incorporer la farine sans trop travailler la pâte.",
        "Incorporez délicatement les biscuits Biscoff concassés et les pépites de chocolat blanc.",
        "Placez minimum 3h au frigo (optionnel mais le goût sera bien meilleur!)",
        "Déposez des boules de pâte sur une plaque recouverte de papier cuisson.",
        "Faites cuire à 170–175°C (350°F) jusqu’à ce que les bords soient pris et le centre encore moelleux, puis laissez reposer avant de transférer sur une grille.",
        "Vous pouvez faire fondre un peu de pâte à tartiner Biscoff et la verser en petites lamelles sur les cookies refroidis, puis ajouter des morceaux de Biscoff concassés pour la finition, si vous le souhaitez."
      ]
    }
  },

  {
    id: "coffee-caramel-layer-cake",
    toolKey: "coffeeCaramelLayerCake",
    href: isFrench
      ? "recipe-fr.html?id=coffee-caramel-layer-cake"
      : "recipe.html?id=coffee-caramel-layer-cake",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_1494.JPG",
    photoPosition: "50% 50%",
    photoScale: 1,
    tags: [
      "cake",
      "gâteau",
      "layer cake",
      "coffee",
      "café",
      "caramel",
      "buttercream",
      "crème au beurre",
      "espresso",
      "dessert",
      "baking"
    ],
    en: {
      title: "Coffee Caramel Layer Cake",
      subtitle:
        "A rich coffee cake filled with thick homemade caramel and frosted with classic coffee buttercream.",
      meta: "12 servings - 2h",
      credit: "Julie Marie Eats & Chelsweets",
      imgAlt: "Coffee layer cake filled with thick caramel and frosted with coffee buttercream",
      pan: "8-inch (20 cm) round cake pans (2 layers)",
      bakeTime: "160°C (320°F) until a toothpick comes out clean",
      servings: 12,
      servingsText: "About 10–12 slices",
      videoUrl: "https://www.instagram.com/reel/DecIgkhu9Jr/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://juliemarieeats.com/coffee-cupcakes/",
      sourceLabel: "Julie Marie Eats — Coffee cupcakes & coffee buttercream",
      decoUrl: "https://chelsweets.com/caramel-filling/#recipe",
      decoLabel: "Chelsweets — Thick caramel filling (halved)",
      notes:
        "- This recipe doubles the Julie Marie Eats coffee cupcake batter to make a layer cake, paired with half of the Chelsweets thick caramel filling. <br>- Store caramel filling at room temperature for up to 2 days, or up to a month in the fridge if you have leftovers.",
      signOff: "Enjoy! ☕️🤎✨",
      ingredientGroups: [
        {
          heading: "Coffee Cake",
          items: [
            { name: "Hot water", amount: 240, unit: "g", us: "1 cup" },
            { name: "Instant coffee", amount: 2, unit: "tbsp", us: "2 tbsp" },
            { name: "Granulated sugar", amount: 400, unit: "g", us: "2 cups" },
            { name: "All-purpose flour", amount: 440, unit: "g", us: "3 ½ cups" },
            { name: "Baking powder", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Baking soda", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Salt", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Greek yogurt", amount: 240, unit: "g", us: "1 cup" },
            { name: "Vegetable oil", amount: 150, unit: "g", us: "⅔ cup" },
            { name: "Large eggs, room temperature", amount: 4, unit: "" },
            { name: "Vanilla extract", amount: 3, unit: "tsp", us: "3 tsp" }
          ]
        },
        {
          heading: "Thick Caramel Filling",
          items: [
            { name: "Unsalted butter, room temperature", amount: 56.5, unit: "g", us: "¼ cup" },
            { name: "Packed light brown sugar", amount: 100, unit: "g", us: "½ cup" },
            { name: "Light corn syrup", amount: 60, unit: "ml", us: "¼ cup" },
            { name: "Sweetened condensed milk (¼ can)", amount: 99, unit: "g", us: "3.5 oz" },
            { name: "Heavy whipping cream, room temperature", amount: 7.5, unit: "ml", us: "½ tbsp" },
            { name: "Vanilla extract or vanilla bean paste", amount: 2, unit: "ml", us: "½ tsp" },
            { name: "Fine salt", amount: 3, unit: "g", us: "½ tsp" }
          ]
        },
        {
          heading: "Classic Coffee Buttercream",
          items: [
            { name: "Butter, room temperature", amount: 200, unit: "g", us: "14 tbsp" },
            { name: "Powdered sugar", amount: 360, unit: "g", us: "3 cups" },
            { name: "Brewed coffee, cooled", amount: 4.5, unit: "tsp", us: "4–5 tsp" },
            { name: "Espresso powder", amount: 1.5, unit: "tsp", us: "1 ½ tsp" }
          ]
        }
      ],
      instructions: [
        "<strong>Coffee Cake:</strong> Preheat the oven to 160°C (320°F) conventional and line/grease your cake pans.",
        "Dissolve the instant coffee (2 tbsp) in the hot water (1 cup / 240g) and let it cool slightly while prepping the rest.",
        "In a large bowl, stir together the dry ingredients: granulated sugar, flour, baking powder, baking soda, and salt.",
        "In another bowl, whisk together the wet ingredients—Greek yogurt, vegetable oil, eggs, vanilla extract, and cooled coffee—until combined.",
        "Slowly pour the wet ingredients into the dry while gently stirring until no lumps remain.",
        "Divide evenly into your cake pans and bake at 160°C (320°F) until a toothpick inserted in the center comes out clean. Cool completely before assembling.",
        "<strong>Thick Caramel Filling (half batch):</strong> Add the unsalted butter (¼ cup / 56.5g), light brown sugar (½ cup / 100g), light corn syrup (¼ cup / 60ml), and sweetened condensed milk (3.5 oz / 99g) into a saucepan.",
        "Heat over medium-high heat, stirring constantly until the mixture starts to bubble.",
        "Slowly stir in the heavy whipping cream (½ tbsp / 7.5ml). Place a digital thermometer in the pan and continue stirring until the caramel reaches 225°F (107°C), just below soft-ball stage.",
        "Remove from heat and stir in the vanilla (½ tsp / 2ml) and fine salt (½ tsp / 3g). Pour into a separate container to cool completely; cover once at room temperature.",
        "<strong>Classic Coffee Buttercream:</strong> Dissolve the espresso powder (1 ½ tsp) in the cooled coffee (4–5 tsp) and set aside. Sift the powdered sugar.",
        "Beat the room-temperature butter (200g) on medium-high speed for 4 minutes. Scrape down the sides and mix 2 more minutes.",
        "Add the powdered sugar and dissolved coffee-espresso mixture in 2 parts, mixing on low speed until fully incorporated, then mix until smooth.",
        "<strong>Assemble:</strong> Layer the cooled coffee cakes with the thick caramel filling between layers, frost with the classic coffee buttercream, and enjoy!"
      ]
    },
    fr: {
      title: "Gâteau café & caramel",
      subtitle:
        "Un gâteau moelleux au café garni d’un caramel épais maison et d’une crème au beurre classique au café.",
      meta: "12 parts - 2h",
      credit: "Julie Marie Eats & Chelsweets",
      imgAlt: "Gâteau à étages au café garni de caramel épais et glacé à la crème au beurre au café",
      pan: "Moules à gâteau ronds de 20 cm (8 pouces) (2 couches)",
      bakeTime: "160°C (320°F) jusqu’à ce qu’un cure-dent ressorte propre",
      servings: 12,
      servingsText: "Environ 10 à 12 parts",
      videoUrl: "https://www.instagram.com/reel/DecIgkhu9Jr/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://juliemarieeats.com/coffee-cupcakes/",
      sourceLabel: "Julie Marie Eats — Cupcakes & crème au beurre au café",
      decoUrl: "https://chelsweets.com/caramel-filling/#recipe",
      decoLabel: "Chelsweets — Garniture caramel épais (divisée par 2)",
      notes:
        "- Cette version double la pâte des cupcakes au café de Julie Marie Eats pour faire un gâteau, avec la moitié de la garniture au caramel épais de Chelsweets. <br>- Conservation du caramel seul : jusqu’à 2 jours à température ambiante ou 1 mois au réfrigérateur.",
      signOff: "Bon appétit ! ☕️🤎✨",
      ingredientGroups: [
        {
          heading: "Gâteau au café",
          items: [
            { name: "Eau chaude", amount: 240, unit: "g", us: "1 tasse" },
            { name: "Café soluble", amount: 2, unit: "c. à soupe", us: "2 c. à soupe" },
            { name: "Sucre en poudre", amount: 400, unit: "g", us: "2 tasses" },
            { name: "Farine tout usage", amount: 440, unit: "g", us: "3 ½ tasses" },
            { name: "Levure chimique", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Bicarbonate de soude", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Sel", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Yaourt grec", amount: 240, unit: "g", us: "1 tasse" },
            { name: "Huile végétale", amount: 150, unit: "g", us: "⅔ tasse" },
            { name: "Œufs (gros, temp. ambiante)", amount: 4, unit: "" },
            { name: "Extrait de vanille", amount: 3, unit: "c. à café", us: "3 c. à café" }
          ]
        },
        {
          heading: "Caramel épais",
          items: [
            { name: "Beurre doux à température ambiante", amount: 56.5, unit: "g", us: "¼ tasse" },
            { name: "Cassonade claire (tassée)", amount: 100, unit: "g", us: "½ tasse" },
            { name: "Sirop de maïs clair", amount: 60, unit: "ml", us: "¼ tasse" },
            { name: "Lait concentré sucré (¼ de boîte)", amount: 99, unit: "g", us: "99 g" },
            { name: "Crème liquide entière (temp. ambiante)", amount: 7.5, unit: "ml", us: "½ c. à soupe" },
            { name: "Extrait ou pâte de vanille", amount: 2, unit: "ml", us: "½ c. à café" },
            { name: "Sel fin", amount: 3, unit: "g", us: "½ c. à café" }
          ]
        },
        {
          heading: "Crème au beurre classique au café",
          items: [
            { name: "Beurre à température ambiante", amount: 200, unit: "g", us: "14 c. à soupe" },
            { name: "Sucre glace", amount: 360, unit: "g", us: "3 tasses" },
            { name: "Café infusé refroidi", amount: 4.5, unit: "c. à café", us: "4–5 c. à café" },
            { name: "Café espresso en poudre", amount: 1.5, unit: "c. à café", us: "1 ½ c. à café" }
          ]
        }
      ],
      instructions: [
        "<strong>Gâteau au café :</strong> Préchauffer le four à 160°C (320°F) en chaleur traditionnelle et chemiser/graisser vos moules à gâteau.",
        "Dissoudre le café soluble (2 c. à soupe) dans l’eau chaude (240 g / 1 tasse) et laisser tiédir pendant la préparation.",
        "Dans un grand saladier, mélanger les ingrédients secs : sucre, farine, levure chimique, bicarbonate et sel.",
        "Dans un autre bol, fouetter les ingrédients liquides : yaourt grec, huile végétale, œufs, vanille et café tiédi.",
        "Verser lentement les liquides sur les secs en mélangeant doucement jusqu’à ce qu’il n’y ait plus de grumeaux.",
        "Répartir dans les moules et cuire à 160°C (320°F) jusqu’à ce qu’un cure-dent planté au centre ressorte propre. Laisser refroidir complètement avant le montage.",
        "<strong>Caramel épais (demi-recette) :</strong> Mettre le beurre doux (56,5 g / ¼ tasse), la cassonade claire (100 g / ½ tasse), le sirop de maïs (60 ml / ¼ tasse) et le lait concentré sucré (99 g) dans une casserole.",
        "Chauffer à feu moyen-vif en remuant constamment jusqu’à ce que le mélange commence à bouillonner.",
        "Incorporer lentement la crème liquide (7,5 ml / ½ c. à soupe). Placer un thermomètre digital et continuer à remuer jusqu’à atteindre 107°C (225°F), juste avant le stade du petit boulé.",
        "Retirer du feu et ajouter la vanille (2 ml / ½ c. à café) et le sel fin (3 g / ½ c. à café). Verser dans un récipient séparé pour laisser refroidir, puis couvrir une fois à température ambiante.",
        "<strong>Crème au beurre classique au café :</strong> Dissoudre le café espresso en poudre (1 ½ c. à café) dans le café refroidi (4–5 c. à café) et réserver. Tamiser le sucre glace.",
        "Battre le beurre à température ambiante (200 g) à vitesse moyenne-haute pendant 4 minutes. Racler les bords et battre encore 2 minutes.",
        "Ajouter le sucre glace et le mélange café-espresso en 2 fois à vitesse basse jusqu’à incorporation, puis lisser la crème.",
        "<strong>Montage :</strong> Garnir l’intérieur du gâteau avec le caramel épais, glacer avec la crème au beurre classique au café et déguster !"
      ]
    }
  },

  {
    id: "brown-butter-dark-chocolate-chip-cookies",
    toolKey: "brownButterDarkChocolateChipCookies",
    href: isFrench
      ? "recipe-fr.html?id=brown-butter-dark-chocolate-chip-cookies"
      : "recipe.html?id=brown-butter-dark-chocolate-chip-cookies",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_8366.JPG",
    photoPosition: "50% 50%",
    photoScale: 1,
    tags: [
      "cookie",
      "cookies",
      "chocolate chip",
      "dark chocolate",
      "chocolat noir",
      "brown butter",
      "beurre noisette",
      "baking",
      "dessert"
    ],
    en: {
      title: "Brown Butter Dark Chocolate Chip Cookies",
      subtitle:
        "Crisp-edged, soft-centered cookies made with nutty brown butter and rich dark chocolate.",
      meta: "12 cookies - chill 3h - 4h",
      credit: "Adapted from microbakerygirl's cookie base",
      imgAlt: "Brown butter dark chocolate chip cookies with melted dark chocolate",
      pan: "Parchment-lined baking sheet",
      bakeTime: "350°F (170°C) convection — about 14–16 minutes until edges set and centers look slightly soft",
      servings: 12,
      servingsText: "About 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DZaY9TAuN5M/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://www.instagram.com/microbakerygirl?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==",
      sourceLabel: "microbakerygirl (Instagram) — Adapted cookie base",
      decoUrl: "",
      decoLabel: "",
      notes:
        "- Adapted from microbakerygirl's cookie base using brown butter and dark chocolate instead of softened butter and milk chocolate.<br>- Let the brown butter cool slightly before mixing with the sugars so it doesn't melt the chocolate when folded in.<br>- Optional: gently scoot a round cutter around warm cookies right out of the oven for even round edges, and finish with flaky sea salt.",
      signOff: "Enjoy! 🤎🍪",
      ingredientGroups: [
        {
          heading: "Brown Butter Dark Chocolate Chip Cookies",
          items: [
            { name: "All-purpose flour", amount: 393, unit: "g", us: "2 ¾ cups" },
            { name: "Baking soda", amount: 8, unit: "g", us: "½ tbsp" },
            { name: "Cornstarch", amount: 9, unit: "g", us: "½ tbsp + pinch" },
            { name: "Salt", amount: 2, unit: "g", us: "½ tsp" },
            { name: "Brown butter", amount: 258, unit: "g", us: "1 cup + 2 tbsp" },
            { name: "Dark brown sugar", amount: 171, unit: "g", us: "¾ cup" },
            { name: "Granulated sugar", amount: 57, unit: "g", us: "¼ cup" },
            { name: "1 whole egg + 1 yolk", amount: "", unit: "", us: "" },
            { name: "Vanilla extract", amount: 15, unit: "g", us: "1 tbsp + ½ tsp" },
            { name: "Dark chocolate", amount: 225, unit: "g", us: "1 ⅓ cups" }
          ]
        }
      ],
      instructions: [
        "Brown the butter in a saucepan over medium heat until fragrant, golden, and nutty with browned milk solids, then let it cool slightly.",
        "In a large bowl, whisk together the flour, baking soda, cornstarch, and salt.",
        "In a medium bowl, mix the cooled brown butter, dark brown sugar, and granulated sugar until combined.",
        "In a small bowl, whisk the whole egg, egg yolk, and vanilla extract, then stir into the butter and sugar mixture until smooth.",
        "Pour the wet mixture into the dry ingredients and mix until a soft dough forms without overworking it.",
        "Fold in the dark chocolate by hand or with a spatula until evenly distributed.",
        "Chill the dough (or portioned dough balls) in the refrigerator for at least 3 hours before baking so the flavor develops and the cookies hold their shape and enhance flavor.",
        "Preheat the oven to 350°F (170°C) convection and bake on a parchment-lined sheet for about 14–16 minutes until the edges are set and the centers stay soft; let cool on the pan."
      ]
    },
    fr: {
      title: "Cookies au chocolat noir",
      subtitle:
        "Des cookies au beurre noisette et garnis de chocolat noir.",
      meta: "12 cookies - repos 3h - 4h",
      credit: "Adapté de la base de cookies de microbakerygirl",
      imgAlt: "Cookies au beurre noisette et au chocolat noir",
      pan: "Plaque recouverte de papier cuisson",
      bakeTime: "170°C (350°F) chaleur tournante — environ 14–16 min jusqu’à ce que les bords soient pris et le centre encore moelleux",
      servings: 12,
      servingsText: "Environ 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DZaY9TAuN5M/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://www.instagram.com/microbakerygirl?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==",
      sourceLabel: "microbakerygirl (Instagram) — Base adaptée",
      decoUrl: "",
      decoLabel: "",
      notes:
        "- Adapté de la base de cookies de microbakerygirl avec du beurre noisette et du chocolat noir à la place du beurre pommade et du chocolat au lait.<br>- Laissez tiédir le beurre noisette avant de l’incorporer afin de ne pas faire fondre le chocolat trop vite.<br>- Astuce : vous pouvez passer un emporte-pièce rond autour des cookies tièdes à la sortie du four pour régulariser la forme, et ajouter une pincée de fleur de sel.",
      signOff: "Régalez-vous ! 🤎🍪",
      ingredientGroups: [
        {
          heading: "Cookies au beurre noisette et chocolat noir",
          items: [
            { name: "Farine tout usage", amount: 393, unit: "g", us: "2 ¾ cups" },
            { name: "Bicarbonate de soude", amount: 8, unit: "g", us: "½ tbsp" },
            { name: "Fécule de maïs", amount: 9, unit: "g", us: "½ tbsp + pinch" },
            { name: "Sel", amount: 2, unit: "g", us: "½ tsp" },
            { name: "Beurre noisette", amount: 258, unit: "g", us: "1 cup + 2 tbsp" },
            { name: "Cassonade foncée", amount: 171, unit: "g", us: "¾ cup" },
            { name: "Sucre en poudre", amount: 57, unit: "g", us: "¼ cup" },
            { name: "1 œuf entier + 1 jaune", amount: "", unit: "", us: "" },
            { name: "Extrait de vanille", amount: 15, unit: "g", us: "1 tbsp + ½ tsp" },
            { name: "Chocolat noir", amount: 225, unit: "g", us: "1 ⅓ cups" }
          ]
        }
      ],
      instructions: [
        "Faites chauffer le beurre dans une casserole à feu moyen jusqu’à obtenir un beurre noisette bien doré à l’odeur de noisette, puis laissez-le tiédir.",
        "Dans un grand saladier, mélangez la farine, le bicarbonate de soude, la fécule de maïs et le sel.",
        "Dans un bol moyen, mélangez le beurre noisette tiédi, la cassonade foncée et le sucre en poudre.",
        "Dans un petit bol, fouettez l’œuf entier, le jaune d’œuf et l’extrait de vanille, puis incorporez au mélange beurre-sucre jusqu’à obtenir une texture homogène.",
        "Versez la préparation liquide dans les ingrédients secs et mélangez juste assez pour former une pâte souple sans trop la travailler.",
        "Incorporez le chocolat noir à la main ou à la spatule pour bien le répartir.",
        "Placez la pâte (ou les boules de pâte) minimum 3 heures au réfrigérateur avant cuisson afin de développer les saveurs et d’éviter un étalement excessif et d'améliorer le goût.",
        "Préchauffez le four à 170°C (350°F) chaleur tournante et faites cuire sur plaque recouverte de papier cuisson pendant environ 14–16 minutes jusqu’à ce que les bords soient pris et le cœur moelleux ; laissez reposer sur la plaque."
      ]
    }
  },

  {
    id: "oatmeal-banana-muffins",
    toolKey: "oatmealBananaMuffins",
    href: isFrench
      ? "recipe-fr.html?id=oatmeal-banana-muffins"
      : "recipe.html?id=oatmeal-banana-muffins",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_8819.JPG",
    photoPosition: "50% 30%",
    photoScale: 1.10,
    tags: [
      "muffin",
      "muffins",
      "oatmeal",
      "avoine",
      "banana",
      "banane",
      "healthy",
      "breakfast",
      "petit-dejeuner",
      "baking"
    ],
    en: {
      title: "Oatmeal Banana Muffins",
      subtitle:
        "Soft, naturally sweetened whole wheat banana muffins made with maple syrup, coconut oil, and old-fashioned oats.",
      meta: "12 muffins - 1h",
      credit: "Adapted from Cookie and Kate",
      imgAlt: "Oatmeal banana muffins topped with oats and raw sugar",
      pan: "12-cup muffin tin",
      bakeTime: "325°F (165°C) for 22–25 min",
      servings: 12,
      servingsText: "12 muffins",
      videoUrl: "https://www.instagram.com/reel/DZsXGO0Cfgq/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://cookieandkate.com/healthy-banana-muffins-recipe/",
      sourceLabel: "Cookie and Kate — Healthy Banana Muffins",
      notes:
        "- Fold in up to 3/4 cup mix-ins like chocolate chips, chopped nuts, or dried cranberries if you like.<br>- Keeps up to 2 days at room temperature, 4 days in the fridge, or up to 3 months in the freezer.<br>- To make them vegan, swap the eggs for flax eggs, use maple syrup, and stick with plant milk.",
      signOff: "Enjoy! 🍌🥣",
      ingredientGroups: [
        {
          heading: "Muffin Batter",
          items: [
            { name: "Melted coconut oil (or olive oil)", amount: 80, unit: "ml", us: "1/3 cup" },
            { name: "Maple syrup (or honey)", amount: 120, unit: "ml", us: "1/2 cup" },
            { name: "2 eggs (room temp)", amount: "", unit: "", us: "" },
            { name: "Mashed ripe bananas (about 3)", amount: 240, unit: "g", us: "1 cup" },
            { name: "Milk of choice (or water)", amount: 60, unit: "ml", us: "1/4 cup" },
            { name: "Baking soda", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Vanilla extract", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Salt", amount: 0.5, unit: "tsp", us: "1/2 tsp" },
            { name: "Cinnamon", amount: 0.5, unit: "tsp", us: "1/2 tsp" },
            { name: "Whole wheat flour", amount: 210, unit: "g", us: "1 3/4 cups" },
            { name: "Old-fashioned oats (plus more for topping)", amount: 30, unit: "g", us: "1/3 cup" }
          ]
        },
        {
          heading: "Topping",
          items: [
            { name: "Raw (turbinado) or granulated sugar", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Cinnamon", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Old-fashioned oats", amount: 1, unit: "tsp", us: "1 tsp" }
          ]
        }
      ],
      instructions: [
        "Preheat the oven to 325°F (165°C). Grease a 12-cup muffin tin if it isn't non-stick.",
        "In a large bowl, whisk the melted coconut oil and maple syrup together. Add the eggs and beat well.",
        "Mix in the mashed bananas and milk, then stir in the baking soda, vanilla extract, salt, and cinnamon.",
        "Add the flour and oats and mix with a large spoon just until combined. Fold in any optional mix-ins now.",
        "Divide the batter evenly among the 12 cups, filling each about two-thirds full.",
        "Sprinkle the tops with about 1 tbsp of oats in total and 1 tsp of raw sugar (plus a pinch of cinnamon if desired).",
        "Bake for 22–25 minutes, or until a toothpick inserted into the center comes out clean.",
        "Set the pan on a wire rack to cool; run a butter knife around the edges if needed to loosen the muffins."
      ]
    },
    fr: {
      title: "Muffins avoine et banane",
      subtitle:
        "Des muffins moelleux à la farine complète et à la banane, sucrés naturellement au sirop d’érable et parsemés de flocons d’avoine.",
      meta: "12 muffins - 1h",
      credit: "Adapté de Cookie and Kate",
      imgAlt: "Muffins avoine et banane garnis de flocons d’avoine et sucre roux",
      pan: "Moule à 12 muffins",
      bakeTime: "165°C (325°F) pendant 22–25 min",
      servings: 12,
      servingsText: "12 muffins",
      videoUrl: "https://www.instagram.com/reel/DZsXGO0Cfgq/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://cookieandkate.com/healthy-banana-muffins-recipe/",
      sourceLabel: "Cookie and Kate — Recette originale",
      notes:
        "- Vous pouvez ajouter jusqu’à 3/4 cup de garnitures (pépites de chocolat, noix hachées ou cranberries séchées).<br>- Se conserve 2 jours à température ambiante, 4 jours au réfrigérateur ou jusqu’à 3 mois au congélateur.<br>- Pour une version vegan, remplacez les œufs par des œufs de lin et utilisez du lait végétal et du sirop d’érable.",
      signOff: "Régalez-vous ! 🍌🥣",
      ingredientGroups: [
        {
          heading: "Pâte à muffins",
          items: [
            { name: "Huile de coco fondue (ou huile d’olive)", amount: 80, unit: "ml", us: "1/3 tasse" },
            { name: "Sirop d’érable (ou miel)", amount: 120, unit: "ml", us: "1/2 tasse" },
            { name: "2 œufs (temp. ambiante)", amount: "", unit: "", us: "" },
            { name: "Bananes mûres écrasées (env. 3)", amount: 240, unit: "g", us: "1 tasse" },
            { name: "Lait au choix (ou eau)", amount: 60, unit: "ml", us: "1/4 tasse" },
            { name: "Bicarbonate de soude", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Extrait de vanille", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Sel", amount: 0.5, unit: "c. à café", us: "1/2 c. à café" },
            { name: "Cannelle", amount: 0.5, unit: "c. à café", us: "1/2 c. à café" },
            { name: "Farine complète", amount: 210, unit: "g", us: "1 3/4 tasses" },
            { name: "Flocons d’avoine (plus pour le dessus)", amount: 30, unit: "g", us: "1/3 tasse" }
          ]
        },
        {
          heading: "Garniture",
          items: [
            { name: "Sucre roux (turbinado) ou sucre en poudre", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Cannelle", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Flocons d'avoine", amount: 1, unit: "c. à café", us: "1 c. à café" }
          ]
        }
      ],
      instructions: [
        "Préchauffez le four à 165°C (325°F). Graissez un moule à 12 muffins s’il n’est pas antiadhésif.",
        "Dans un grand saladier, fouettez l’huile de coco fondue et le sirop d’érable. Ajoutez les œufs et battez bien.",
        "Incorporez les bananes écrasées et le lait, puis mélangez avec le bicarbonate, la vanille, le sel et la cannelle.",
        "Ajoutez la farine et les flocons d’avoine et mélangez à la cuillère juste assez pour combiner. Incorporez les garnitures optionnelles à cette étape.",
        "Répartissez la pâte équitablement dans les 12 empreintes, aux deux tiers de la hauteur environ.",
        "Parsemez le dessus d’environ 1 c. à soupe de flocons d’avoine au total et de 1 c. à café de sucre roux (plus un peu de cannelle si désiré).",
        "Enfournez pour 22 à 25 minutes, jusqu’à ce qu’un cure-dent inséré au centre ressorte propre.",
        "Laissez refroidir sur une grille ; passez une lame de couteau sur le bord si nécessaire pour démouler."
      ]
    }
  },

  {
    id: "peach-and-blueberry-tart",
    toolKey: "peachAndBlueberryTart",
    href: isFrench
      ? "recipe-fr.html?id=peach-and-blueberry-tart"
      : "recipe.html?id=peach-and-blueberry-tart",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_9942.JPG",
    photoPosition: "50% 50%",
    photoScale: 1,
    tags: [
      "tart",
      "tarte",
      "peach",
      "peche",
      "apricot",
      "abricot",
      "blueberry",
      "myrtille",
      "almond cream",
      "creme d'amandes",
      "pate sucree",
      "baking",
      "dessert"
    ],
    en: {
      title: "Peach and Blueberry Tart",
      subtitle:
        "A pâte sucrée tart layered with almond cream, homemade peach-apricot and blueberry jams, and decorated with thin peach slices and a blueberry center flower.",
      meta: "10 servings - 2h",
      credit: "Empreinte Sucrée & Ma Pâtisserie",
      imgAlt: "Full-size peach and blueberry tart decorated with thin peach slices and a blueberry flower center",
      pan: "Full-size tart ring or tart pan (using pâte sucrée base)",
      bakeTime: "340°F (170°C) convection for 10–15 min (pre-bake shell), plus baking with almond cream/filling as needed",
      servings: 10,
      servingsText: "10",
      videoUrl: "https://www.instagram.com/p/Db3iCt-jj7u/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://mapatisserie.fr/recette/cremes/recette-creme-amande/",
      sourceLabel: "Ma Pâtisserie — Recette crème d'amande",
      decoUrl: "https://empreintesucree.fr/pate-sucree/",
      decoLabel: "Empreinte Sucrée — Pâte sucrée (tart base)",
      notes:
        "- Full pâte sucrée batch makes two 26 cm tarts or ~12 mini tart shells; roll two-thirds for one tart and wrap/freeze any extra dough.<br>- Peach-apricot jam was made by eye with about 3 peaches, 5 apricots, brown sugar, 2 tsp white sugar, and water; blueberry jam used a generous portion of blueberries (less total jam than the peach-apricot batch) with everything adjusted to taste.<br>- Don't whip air into the almond cream—mixing gently keeps it from puffing and sinking while baking.",
      signOff: "Enjoy! 🍑🫐✨",
      ingredientGroups: [
        {
          heading: "Pâte Sucrée (Tart Base)",
          items: [
            { name: "Butter, softened", amount: 150, unit: "g", us: "2/3 cup" },
            { name: "Powdered sugar", amount: 95, unit: "g", us: "3/4 cup + 1 tbsp" },
            { name: "Almond flour (or hazelnut flour)", amount: 30, unit: "g", us: "1/3 cup" },
            { name: "1 egg (about 60 g)", amount: "", unit: "", us: "" },
            { name: "2 pinches of salt", amount: "", unit: "", us: "" },
            { name: "All-purpose flour (preferably T55)", amount: 250, unit: "g", us: "2 cups" }
          ]
        },
        {
          heading: "Almond Cream (Crème d'Amandes)",
          items: [
            { name: "Almond flour (plain or toasted)", amount: 75, unit: "g", us: "3/4 cup" },
            { name: "Powdered sugar", amount: 75, unit: "g", us: "2/3 cup" },
            { name: "Unsalted butter, softened (pommade)", amount: 50, unit: "g", us: "3.5 tbsp" },
            { name: "1 whole egg (small, about 45 g)", amount: "", unit: "", us: "" },
            { name: "Amber rum (optional)", amount: 1, unit: "tbsp", us: "1 tbsp" },
            { name: "Vanilla bean or extract (optional)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Peach & Apricot Jam (To taste) - The texture should be like apple sauce",
          items: [
            { name: "Peaches (about 3)", amount: "", unit: "", us: "" },
            { name: "Apricots (about 5)", amount: "", unit: "", us: "" },
            { name: "Brown sugar (adjusted to taste)", amount: "", unit: "", us: "" },
            { name: "White sugar", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Water (as needed)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Blueberry Jam (To taste) - The texture should be like apple sauce",
          items: [
            { name: "Blueberries (generous amount, less total jam than peach-apricot) - about 2 cups", amount: "", unit: "", us: "" },
            { name: "White sugar & water (adjusted to taste)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Decoration",
          items: [
            { name: "Peaches, thinly sliced (about 4)", amount: "", unit: "", us: "" },
            { name: "Blueberries (about 1 cup, for center flower)", amount: 140, unit: "g", us: "1 cup" }
          ]
        }
      ],
      instructions: [
        "Make the pâte sucrée: beat the softened butter in a stand mixer with the paddle attachment, then mix in powdered sugar, almond or hazelnut flour, egg, and 2 pinches of salt on medium speed until smooth.",
        "Add the flour on low speed just until incorporated so the dough stays tender; roll between two sheets of parchment or silicone to 2–3 mm thick, chill at least 1 hour (or chill 2+ hours before rolling), line your full tart ring/pan on a baking mat or parchment without moving it afterward, chill to prevent shrinkage, and pre-bake at 340°F (170°C) convection for 10–15 minutes.",
        "Optional: spread 75 g almond flour on a baking sheet, toast for 20 minutes at 284°F (140°C), and cool completely.",
        "In a bowl or stand mixer with the paddle attachment, cream together 75 g almond flour, 75 g powdered sugar, and 50 g softened butter on low speed (or whisk gently without beating) until smooth.",
        "Mix in 1 whole egg just until absorbed, then add 1 tbsp amber rum (optional) and/or vanilla seeds/extract and mix gently on low speed until smooth without whipping in air; chill in a piping bag or covered until use.",
        "Simmer the peach and apricot jam  with brown sugar, 2 tsp white sugar, and a splash of water until thickened and flavorful, adjusting to taste; separately cook a batch of blueberry jam (smaller total volume than the peach-apricot jam) with sugar and a splash of water to taste.",
        "Assemble and bake the tart with the almond cream for about 15 minutes until set and golden, then let cool.",
        "Decorate the top with about 4 thinly sliced peaches and arrange about 1 cup of blueberries in the center to form a flower shape before serving."
      ]
    },
    fr: {
      title: "Tarte pêche et myrtille",
      subtitle:
        "Une grande tarte sur pâte sucrée garnie de crème d’amandes, de confitures maison pêche-abricot et myrtille, décorée de fines tranches de pêche et d’une fleur de myrtilles au centre.",
      meta: "10 parts - 2h",
      credit: "Empreinte Sucrée & Ma Pâtisserie",
      imgAlt: "Grande tarte pêche et myrtille décorée de fines tranches de pêche et d’une fleur de myrtilles",
      pan: "Grand cercle ou moule à tarte (base pâte sucrée)",
      bakeTime: "170°C chaleur tournante pendant 10–15 min (précuisson du fond), puis cuisson avec garniture selon besoin",
      servings: 10,
      servingsText: "10",
      videoUrl: "https://www.instagram.com/p/Db3iCt-jj7u/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://mapatisserie.fr/recette/cremes/recette-creme-amande/",
      sourceLabel: "Ma Pâtisserie — Recette crème d'amande",
      decoUrl: "https://empreintesucree.fr/pate-sucree/",
      decoLabel: "Empreinte Sucrée — Pâte sucrée (base de tarte)",
      notes:
        "- La recette complète de pâte sucrée donne deux tartes de 26 cm ou env. 12 mini-tartelettes ; étalez les 2/3 pour une tarte et gardez le reste filmé ou congelé.<br>- Confiture pêche-abricot préparée à l’œil avec env. 3 pêches, 5 abricots, sucre brun, 2 c. à café de sucre blanc et de l’eau ; confiture de myrtilles avec une belle quantité de myrtilles (en moindre quantité que la pêche-abricot), le tout ajusté au goût.<br>- Ne faites pas monter la crème d’amandes avec de l’air pour éviter qu’elle ne gonfle puis ne retombe à la cuisson.",
      signOff: "Régalez-vous ! 🍑🫐✨",
      ingredientGroups: [
        {
          heading: "Pâte sucrée (base de tarte)",
          items: [
            { name: "Beurre souple", amount: 150, unit: "g", us: "2/3 tasse" },
            { name: "Sucre glace", amount: 95, unit: "g", us: "3/4 tasse + 1 c. à soupe" },
            { name: "Poudre d’amandes (ou de noisettes)", amount: 30, unit: "g", us: "1/3 tasse" },
            { name: "1 œuf (env. 60 g)", amount: "", unit: "", us: "" },
            { name: "2 pincées de sel", amount: "", unit: "", us: "" },
            { name: "Farine (de préférence type 55)", amount: 250, unit: "g", us: "2 tasses" }
          ]
        },
        {
          heading: "Crème d’amandes",
          items: [
            { name: "Poudre d’amande (nature ou torréfiée)", amount: 75, unit: "g", us: "3/4 tasse" },
            { name: "Sucre glace", amount: 75, unit: "g", us: "2/3 tasse" },
            { name: "Beurre doux 82 % M.G. mou (pommade)", amount: 50, unit: "g", us: "3.5 c. à soupe" },
            { name: "1 œuf entier (petit, env. 45 g)", amount: "", unit: "", us: "" },
            { name: "Rhum ambré (facultatif)", amount: 1, unit: "c. à soupe", us: "1 c. à soupe" },
            { name: "Gousse de vanille ou extrait (facultatif)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Confiture pêche & abricot (à l’œil) - La texture devrait être comme une compote",
          items: [
            { name: "Pêches (env. 3)", amount: "", unit: "", us: "" },
            { name: "Abricots (env. 5)", amount: "", unit: "", us: "" },
            { name: "Sucre brun (ajusté au goût)", amount: "", unit: "", us: "" },
            { name: "Sucre blanc", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Eau (selon besoin)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Confiture de myrtilles (à l’œil) - La texture devrait être comme une compote",
          items: [
            { name: "Myrtilles (belle quantité, en moindre volume que la confiture pêche-abricot) - environ 2 tasses", amount: "", unit: "", us: "" },
            { name: "Sucre blanc et eau (ajustés au goût)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Décoration",
          items: [
            { name: "Pêches coupées en fines tranches (env. 4)", amount: "", unit: "", us: "" },
            { name: "Myrtilles (env. 1 tasse, pour la fleur au centre)", amount: 140, unit: "g", us: "1 tasse" }
          ]
        }
      ],
      instructions: [
        "Préparez la pâte sucrée : mélangez le beurre souple au robot (feuille), puis ajoutez sucre glace, poudre d’amandes ou de noisettes, œuf et 2 pincées de sel à vitesse moyenne jusqu’à homogénéité.",
        "Ajoutez la farine à vitesse lente juste assez pour l’incorporer afin de garder une pâte souple ; étalez entre deux feuilles de papier cuisson ou silicone sur 2–3 mm, réservez au frais au moins 1 heure (ou 2 h minimum avant d’étaler), foncez votre grand cercle ou moule posé sur tapis perforé ou papier cuisson sans le déplacer ensuite, laissez reposer au frais puis précuisez 10–15 min à 170°C chaleur tournante.",
        "Optionnel : étalez 75 g de poudre d’amande sur une plaque, torréfiez 20 min à 140°C, puis laissez refroidir complètement.",
        "Réunissez 75 g de poudre d’amande, 75 g de sucre glace et 50 g de beurre doux pommade (jamais fondu) et crémez à vitesse lente (ou au fouet sans battre) jusqu’à homogénéité.",
        "Incorporez 1 œuf entier juste assez pour qu’il soit absorbé, ajoutez 1 c. à soupe de rhum ambré (facultatif) et/ou la vanille, et mélangez à vitesse lente jusqu’à obtenir une crème lisse sans faire monter d’air ; réservez au frais (poche à douille ou filmée au contact).",
        "Faites compoter à l’œil les pêches et abricots avec du sucre brun, 2 c. à café de sucre blanc et un peu d’eau en ajustant au goût ; préparez à part une confiture de myrtilles (en plus petite quantité totale que la confiture pêche-abricot) avec sucre et eau selon votre goût.",
        "Garnissez et cuisez la tarte avec la crème d’amandes environ 15 minutes, puis laissez refroidir.",
        "Décorez le dessus avec environ 4 pêches coupées en fines tranches et disposez environ 1 tasse de myrtilles au centre pour former une fleur avant de servir."
      ]
    }
  },

  {
    id: "chocolate-layer-cake",
    toolKey: "chocolateLayerCake",
    href: isFrench
      ? "recipe-fr.html?id=chocolate-layer-cake"
      : "recipe.html?id=chocolate-layer-cake",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_2764.jpeg",
    photoPosition: "50% 50%",
    photoScale: 1.1,
    tags: [
      "cake",
      "gateau",
      "chocolate",
      "chocolat",
      "layer cake",
      "caramel",
      "biscoff",
      "buttercream",
      "creme au beurre",
      "coffee",
      "cafe",
      "baking",
      "dessert"
    ],
    en: {
      title: "Chocolate Layer Cake",
      subtitle:
        "A rich two-layer chocolate cake filled with thick homemade caramel and crushed Biscoff cookies, finished with coffee buttercream.",
      meta: "12 servings - 3h",
      credit: "Add a Pinch & Chelsweets • Buttercream",
      imgAlt: "Chocolate layer cake filled with caramel and Biscoff and frosted with coffee buttercream",
      pan: "Two 9-inch (23 cm) round cake pans",
      bakeTime: "350°F (175°C) for 30–35 min",
      servings: 12,
      servingsText: "1 two-layer 9-inch cake (about 12 slices)",
      videoUrl: "https://www.instagram.com/p/DOiXd35jSra/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://addapinch.com/the-best-chocolate-cake-recipe-ever/",
      sourceLabel: "Add a Pinch — Best Chocolate Cake",
      decoUrl: "https://chelsweets.com/caramel-filling/#recipe",
      decoLabel: "Chelsweets — Thick Caramel Filling",
      notes:
        "- Caramel can be stored at room temperature for up to 2 days or in the refrigerator for up to 1 month.<br>- When stacking the layers, scatter broken Biscoff pieces directly on top of the thick caramel.<br>- Adjust the buttercream consistency with a splash more water or powdered sugar if needed.",
      signOff: "Enjoy! 🍫☕✨",
      ingredientGroups: [
        {
          heading: "Chocolate Cake",
          items: [
            { name: "All-purpose flour (spooned + leveled)", amount: 240, unit: "g", us: "2 cups" },
            { name: "Granulated sugar", amount: 396, unit: "g", us: "2 cups" },
            { name: "Unsweetened cocoa powder", amount: 63, unit: "g", us: "3/4 cup" },
            { name: "Baking powder", amount: 8, unit: "g", us: "2 tsp" },
            { name: "Baking soda", amount: 9, unit: "g", us: "1 1/2 tsp" },
            { name: "Kosher salt", amount: 2.8, unit: "g", us: "1 tsp" },
            { name: "Espresso powder", amount: 2.3, unit: "g", us: "1 tsp" },
            { name: "Milk (or buttermilk, almond, or coconut milk)", amount: 227, unit: "g", us: "1 cup" },
            { name: "Vegetable oil (or canola / melted coconut oil)", amount: 99, unit: "g", us: "1/2 cup" },
            { name: "2 large eggs (about 100 g)", amount: "", unit: "", us: "" },
            { name: "Vanilla extract", amount: 9.4, unit: "g", us: "2 tsp" },
            { name: "Boiling water", amount: 227, unit: "g", us: "1 cup" }
          ]
        },
        {
          heading: "Thick Caramel Filling & Biscoff",
          items: [
            { name: "Unsalted butter, room temperature", amount: 113, unit: "g", us: "1/2 cup" },
            { name: "Light brown sugar, packed", amount: 200, unit: "g", us: "1 cup" },
            { name: "Light corn syrup", amount: 120, unit: "ml", us: "1/2 cup" },
            { name: "Sweetened condensed milk (1/2 can)", amount: 198, unit: "g", us: "7 oz" },
            { name: "Heavy whipping cream, room temperature", amount: 15, unit: "ml", us: "1 tbsp" },
            { name: "Vanilla extract or vanilla bean paste", amount: 4, unit: "ml", us: "1 tsp" },
            { name: "Fine salt", amount: 6, unit: "g", us: "1 tsp" },
            { name: "Broken Biscoff cookies (to layer over caramel)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Buttercream",
          items: [
            { name: "Butter, room temperature", amount: 200, unit: "g", us: "14 tbsp" },
            { name: "Powdered sugar", amount: 360, unit: "g", us: "3 cups" },
            { name: "Hot water (to dilute the sugar)", amount: 60, unit: "ml", us: "1/4 cup" },
            { name: "Vanilla extract", amount: 1.5, unit: "tbsp", us: "1 1/2 tbsp" },
            { name: "Salt", amount: 1, unit: "tsp", us: "1 tsp" }
          ]
        }
      ],
      instructions: [
        "Preheat the oven to 350°F (175°C). Grease and flour two 9-inch (23 cm) cake pans (or spray with baking spray).",
        "In a large bowl or stand mixer, whisk or stir together the flour, sugar, cocoa powder, baking powder, baking soda, kosher salt, and espresso powder.",
        "Add the milk, oil, eggs, and vanilla, and mix on medium speed until well combined. Reduce speed and carefully mix in the boiling water until smooth.",
        "Divide the batter evenly between the two pans and bake for 30–35 minutes, until a toothpick inserted in the center comes out clean.",
        "Cool in the pans for about 10 minutes, then turn out onto wire racks and cool completely.",
        "For the thick caramel filling: combine butter, brown sugar, corn syrup, and sweetened condensed milk in a large saucepan over medium-high heat, stirring constantly until it bubbles.",
        "Slowly stir in the heavy cream, insert a digital thermometer, and keep stirring until the caramel reaches 225°F (107°C), just below soft-ball stage.",
        "Remove from heat, stir in the vanilla and fine salt, and transfer to a bowl to cool completely before covering.",
        "For the coffee buttercream: beat the room-temperature butter until creamy, dissolve/dilute the powdered sugar with the water as you mix it in, then blend in the vanilla and salt until smooth and fluffy.",
        "To assemble: spread the thick caramel filling between the cooled chocolate cake layers, scatter broken Biscoff pieces over the caramel, stack the second layer, and frost the cake with the coffee buttercream."
      ]
    },
    fr: {
      title: "Gâteau au chocolat à étages",
      subtitle:
        "Un gâteau au chocolat moelleux à deux étages, garni d’un caramel épais maison et de morceaux de spéculoos (Biscoff), recouvert d’une crème au beurre au café.",
      meta: "12 parts - 3h",
      credit: "Add a Pinch & Chelsweets • Buttercream",
      imgAlt: "Gâteau au chocolat à étages garni de caramel et Biscoff, recouvert de crème au beurre au café",
      pan: "Deux moules ronds de 23 cm (9 pouces)",
      bakeTime: "175°C (350°F) pendant 30–35 min",
      servings: 12,
      servingsText: "1 gâteau à 2 étages de 23 cm (env. 12 parts)",
      videoUrl: "https://www.instagram.com/p/DOiXd35jSra/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://addapinch.com/the-best-chocolate-cake-recipe-ever/",
      sourceLabel: "Add a Pinch — Best Chocolate Cake",
      decoUrl: "https://chelsweets.com/caramel-filling/#recipe",
      decoLabel: "Chelsweets — Thick Caramel Filling",
      notes:
        "- Le caramel se conserve jusqu’à 2 jours à température ambiante ou jusqu’à 1 mois au réfrigérateur.<br>- Au montage, parsemez des morceaux de biscuits Biscoff directement sur la couche de caramel épais.<br>- Ajustez la texture de la crème au beurre avec un peu d’eau ou de sucre glace si nécessaire.",
      signOff: "Régalez-vous ! 🍫☕✨",
      ingredientGroups: [
        {
          heading: "Gâteau au chocolat",
          items: [
            { name: "Farine tout usage (tassée légèrement)", amount: 240, unit: "g", us: "2 tasses" },
            { name: "Sucre en poudre", amount: 396, unit: "g", us: "2 tasses" },
            { name: "Cacao en poudre non sucré", amount: 63, unit: "g", us: "3/4 tasse" },
            { name: "Levure chimique", amount: 8, unit: "g", us: "2 c. à café" },
            { name: "Bicarbonate de soude", amount: 9, unit: "g", us: "1 1/2 c. à café" },
            { name: "Sel fin / kasher", amount: 2.8, unit: "g", us: "1 c. à café" },
            { name: "Café soluble / expresso en poudre", amount: 2.3, unit: "g", us: "1 c. à café" },
            { name: "Lait (ou babeurre, lait d’amande ou de coco)", amount: 227, unit: "g", us: "1 tasse" },
            { name: "Huile végétale (ou colza / coco fondue)", amount: 99, unit: "g", us: "1/2 tasse" },
            { name: "2 gros œufs (env. 100 g)", amount: "", unit: "", us: "" },
            { name: "Extrait de vanille", amount: 9.4, unit: "g", us: "2 c. à café" },
            { name: "Eau bouillante", amount: 227, unit: "g", us: "1 tasse" }
          ]
        },
        {
          heading: "Garniture caramel épais & Biscoff",
          items: [
            { name: "Beurre doux à température ambiante", amount: 113, unit: "g", us: "1/2 tasse" },
            { name: "Cassonade claire tassée", amount: 200, unit: "g", us: "1 tasse" },
            { name: "Sirop de maïs clair", amount: 120, unit: "ml", us: "1/2 tasse" },
            { name: "Lait concentré sucré (1/2 boîte)", amount: 198, unit: "g", us: "7 oz" },
            { name: "Crème liquide entière à temp. ambiante", amount: 15, unit: "ml", us: "1 c. à soupe" },
            { name: "Extrait ou pâte de vanille", amount: 4, unit: "ml", us: "1 c. à café" },
            { name: "Sel fin", amount: 6, unit: "g", us: "1 c. à café" },
            { name: "Biscuits Biscoff émiettés (sur le caramel)", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Crème au beurre",
          items: [
            { name: "Beurre à température ambiante", amount: 200, unit: "g", us: "14 c. à soupe" },
            { name: "Sucre glace", amount: 360, unit: "g", us: "3 tasses" },
            { name: "Eau chaude (pour diluer le sucre)", amount: 60, unit: "ml", us: "1/4 tasse" },
            { name: "Extrait de vanille", amount: 1.5, unit: "c. à soupe", us: "1 1/2 c. à soupe" },
            { name: "Sel", amount: 1, unit: "c. à café", us: "1 c. à café" }
          ]
        }
      ],
      instructions: [
        "Préchauffez le four à 175°C (350°F). Beurrez et farinez deux moules ronds de 23 cm (ou utilisez un spray de cuisson).",
        "Dans un grand saladier ou le bol du robot, mélangez la farine, le sucre, le cacao, la levure chimique, le bicarbonate, le sel et le café expresso en poudre.",
        "Ajoutez le lait, l’huile, les œufs et la vanille, puis mélangez à vitesse moyenne jusqu’à ce que la pâte soit homogène. Baissez la vitesse et incorporez délicatement l’eau bouillante.",
        "Répartissez la pâte équitablement dans les deux moules et enfournez pendant 30 à 35 minutes, jusqu’à ce qu’un cure-dent inséré au centre ressorte propre.",
        "Laissez tiédir dans les moules environ 10 minutes, puis démoulez sur une grille et laissez refroidir complètement.",
        "Pour le caramel épais : réunissez le beurre, la cassonade, le sirop de maïs et le lait concentré sucré dans une grande casserole à feu moyen-vif en remuant constamment jusqu’à ébullition.",
        "Ajoutez lentement la crème liquide, placez un thermomètre digital et continuez de remuer jusqu’à atteindre 107°C (225°F).",
        "Retirez du feu, incorporez la vanille et le sel fin, puis versez dans un bol pour laisser refroidir complètement avant de couvrir.",
        "Pour la crème au beurre au café : fouettez le beurre mou jusqu’à ce qu’il soit crémeux, incorporez le sucre glace dilué avec l’eau, puis ajoutez la vanille et le sel jusqu’à obtenir une texture lisse.",
        "Montage : étalez le caramel épais sur le premier gâteau refroidi, parsemez de morceaux de biscuits Biscoff cassés, posez le second gâteau par-dessus et recouvrez le tout de crème au beurre au café."
      ]
    }
  },

  {
    id: "mini-lemon-tarts",
    toolKey: "miniLemonTarts",
    href: isFrench
      ? "recipe-fr.html?id=mini-lemon-tarts"
      : "recipe.html?id=mini-lemon-tarts",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_9131.JPG",
    photoPosition: "50% 50%",
    photoScale: 1,
    tags: [
      "tart",
      "tarts",
      "tartelette",
      "tartelettes",
      "lemon",
      "citron",
      "meringue",
      "curd",
      "pate sucree",
      "baking",
      "dessert"
    ],
    en: {
      title: "Mini Lemon Tarts",
      subtitle:
        "Mini lemon tarts with a homemade pâte sucrée base, tangy lemon curd filling, and a golden toasted meringue topping.",
      meta: "8 tarts - 2h",
      credit: "Empreinte Sucrée & Allrecipes",
      imgAlt: "Mini lemon tarts in pâte sucrée shells topped with golden meringue",
      pan: "Mini tartlet molds (or two 26 cm tart rings for full dough batch)",
      bakeTime: "340°F (170°C) convection for 15–20 min (shells), then 325°F (165°C) for 20–25 min (meringue)",
      servings: 8,
      servingsText: "8 mini tarts",
      videoUrl: "https://www.instagram.com/reel/DbD1lzbihIL/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://www.allrecipes.com/recipe/15093/grandmas-lemon-meringue-pie/",
      sourceLabel: "Allrecipes — Lemon Meringue Pie (curd & meringue)",
      decoUrl: "https://empreintesucree.fr/pate-sucree/",
      decoLabel: "Empreinte Sucrée — Pâte sucrée (tart base)",
      notes:
        "- The pâte sucrée batch yields about 12 mini tart shells (or two 26 cm tarts); extra dough freezes well.<br>- Chill/rest the dough and baked shells to reduce shrinkage (I recommend at least 30 min in the freezer for best results). <br>- Cool 45–60 minutes at room temp, then chill uncovered in the fridge for at least 2 hours before serving; store leftovers refrigerated up to 2 days.",
      signOff: "Enjoy! 🍋✨",
      ingredientGroups: [
        {
          heading: "Pâte Sucrée (Tart Base)",
          items: [
            { name: "Butter, softened", amount: 150, unit: "g", us: "2/3 cup" },
            { name: "Powdered sugar", amount: 95, unit: "g", us: "3/4 cup + 1 tbsp" },
            { name: "Almond flour (or hazelnut flour)", amount: 30, unit: "g", us: "1/3 cup" },
            { name: "1 egg (about 60 g)", amount: "", unit: "", us: "" },
            { name: "2 pinches of salt", amount: "", unit: "", us: "" },
            { name: "All-purpose flour (preferably T55)", amount: 250, unit: "g", us: "2 cups" }
          ]
        },
        {
          heading: "Lemon Filling",
          items: [
            { name: "White sugar", amount: 200, unit: "g", us: "1 cup" },
            { name: "All-purpose flour", amount: 16, unit: "g", us: "2 tbsp" },
            { name: "Cornstarch", amount: 24, unit: "g", us: "3 tbsp" },
            { name: "Salt", amount: 0.25, unit: "tsp", us: "1/4 tsp" },
            { name: "Water", amount: 360, unit: "ml", us: "1 1/2 cups" },
            { name: "Medium lemons, juiced and zested (about 2)", amount: "", unit: "", us: "" },
            { name: "Butter", amount: 28, unit: "g", us: "2 tbsp" },
            { name: "4 egg yolks, beaten", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Meringue",
          items: [
            { name: "2 egg whites", amount: "", unit: "", us: "" },
            { name: "White sugar", amount: 50, unit: "g", us: "1/4 cup" }
          ]
        }
      ],
      instructions: [
        "Make the pâte sucrée: in a stand mixer with the paddle attachment, beat the softened butter until smooth, then mix in the powdered sugar, almond or hazelnut flour, egg, and 2 pinches of salt on medium speed until homogeneous.",
        "Add the flour and mix on low speed just until incorporated—stop right away so the dough stays tender.",
        "Roll the dough between two sheets of parchment or silicone to 2–3 mm thick, chill in the fridge for at least 1 hour (or wrap and chill 2+ hours before rolling), then line your mini tart molds on a baking mat or parchment without moving the molds afterward.",
        "Chill the shaped shells in the fridge to reduce shrinkage, then bake at 340°F (170°C) convection for 15–20 minutes until baked through; cool completely.",
        "Preheat the oven to 325°F (165°C). In a medium saucepan, whisk together the white sugar, flour, cornstarch, and salt, then stir in the water, lemon juice, and lemon zest.",
        "Cook over medium-high heat, stirring frequently, until boiling, then stir in the butter.",
        "Place the egg yolks in a small bowl and gradually whisk in about 120 ml (1/2 cup) of the hot lemon mixture to temper them, then whisk the yolk mixture back into the saucepan and bring to a boil while stirring constantly until thick.",
        "Remove from heat and spoon or pipe the lemon filling into the cooled tart shells.",
        "Beat the egg whites in a clean glass, metal, or ceramic bowl with an electric mixer until foamy, gradually add the sugar, and beat until stiff peaks form.",
        "Spread or pipe the meringue over the lemon filling, sealing the edges to the crust, and bake at 325°F (165°C) for about 20–25 minutes until golden brown.",
        "Cool at room temperature for 45–60 minutes, then chill uncovered in the refrigerator for at least 2 hours before serving (keep leftovers refrigerated and eat within 2 days)."
      ]
    },
    fr: {
      title: "Tartellettes au citron",
      subtitle:
        "Des tartellettes au citron sur une pâte sucrée maison, garnies d’un curd acidulé et d’une meringue dorée.",
      meta: "8 tartelettes - 2h",
      credit: "Empreinte Sucrée & Allrecipes",
      imgAlt: "Tartellettes au citron sur pâte sucrée recouvertes de meringue dorée",
      pan: "Moules à tartelettes (ou deux cercles de 26 cm pour toute la pâte)",
      bakeTime: "170°C chaleur tournante pendant 15–20 min (fonds), puis 165°C pendant 20–25 min (meringue)",
      servings: 8,
      servingsText: "8 tartelettes",
      videoUrl: "https://www.instagram.com/reel/DbD1lzbihIL/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://www.allrecipes.com/recipe/15093/grandmas-lemon-meringue-pie/",
      sourceLabel: "Allrecipes — Lemon Meringue Pie (curd et meringue)",
      decoUrl: "https://empreintesucree.fr/pate-sucree/",
      decoLabel: "Empreinte Sucrée — Pâte sucrée (base de tartelette)",
      notes:
        "- La pâte sucrée donne environ 12 mini-tartelettes (ou deux tartes de 26 cm) ; l’excédent se congèle facilement.<br>- Reposez la pâte et les fonds façonnés pour limiter la rétractation (je recommande min 30 min au congélateur pour de meilleurs résultats).<br>- Laissez refroidir 45–60 min à température ambiante, puis réfrigérez sans couvrir au moins 2 heures avant dégustation (à consommer sous 2 jours au frais).",
      signOff: "Régalez-vous ! 🍋✨",
      ingredientGroups: [
        {
          heading: "Pâte sucrée (base de tartelette)",
          items: [
            { name: "Beurre souple", amount: 150, unit: "g", us: "2/3 tasse" },
            { name: "Sucre glace", amount: 95, unit: "g", us: "3/4 tasse + 1 c. à soupe" },
            { name: "Poudre d’amandes (ou de noisettes)", amount: 30, unit: "g", us: "1/3 tasse" },
            { name: "1 œuf (env. 60 g)", amount: "", unit: "", us: "" },
            { name: "2 pincées de sel", amount: "", unit: "", us: "" },
            { name: "Farine (de préférence type 55)", amount: 250, unit: "g", us: "2 tasses" }
          ]
        },
        {
          heading: "Garniture au citron",
          items: [
            { name: "Sucre blanc", amount: 200, unit: "g", us: "1 tasse" },
            { name: "Farine tout usage", amount: 16, unit: "g", us: "2 c. à soupe" },
            { name: "Fécule de maïs", amount: 24, unit: "g", us: "3 c. à soupe" },
            { name: "Sel", amount: 0.25, unit: "c. à café", us: "1/4 c. à café" },
            { name: "Eau", amount: 360, unit: "ml", us: "1 1/2 tasse" },
            { name: "Citrons moyens, jus et zeste (env. 2)", amount: "", unit: "", us: "" },
            { name: "Beurre", amount: 28, unit: "g", us: "2 c. à soupe" },
            { name: "4 jaunes d’œufs battus", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Meringue",
          items: [
            { name: "2 blancs d’œufs", amount: "", unit: "", us: "" },
            { name: "Sucre blanc", amount: 50, unit: "g", us: "1/4 tasse" }
          ]
        }
      ],
      instructions: [
        "Préparez la pâte sucrée : dans le bol du robot muni de la feuille, mélangez le beurre jusqu’à ce qu’il soit souple, puis incorporez le sucre glace, la poudre d’amandes ou de noisettes, l’œuf et les 2 pincées de sel à vitesse moyenne jusqu’à homogénéité.",
        "Ajoutez la farine et pétrissez à vitesse lente en arrêtant dès qu’elle est incorporée afin de ne pas trop travailler la pâte.",
        "Étalez la pâte entre deux feuilles de papier cuisson ou silicone sur 2–3 mm d’épaisseur, réservez au réfrigérateur au moins 1 heure (ou filmez et réservez 2 h minimum avant d’étaler), puis foncez vos moules à tartelettes posés sur tapis perforé ou papier cuisson sans les déplacer ensuite.",
        "Réservez les fonds façonnés au frais pour limiter la rétractation, puis cuisez à 170°C en chaleur tournante pendant 15–20 minutes jusqu’à cuisson complète et laissez refroidir.",
        "Préchauffez le four à 165°C (325°F). Dans une casserole moyenne, fouettez le sucre blanc, la farine, la fécule de maïs et le sel, puis ajoutez l’eau, le jus et le zeste de citron.",
        "Faites chauffer à feu moyen-vif en remuant souvent jusqu’à ébullition, puis incorporez le beurre.",
        "Versez les jaunes d’œufs dans un petit bol et ajoutez progressivement environ 120 ml (1/2 tasse) de préparation chaude tout en fouettant, puis reversez dans la casserole et portez à ébullition en remuant constamment jusqu’à épaississement.",
        "Retirez du feu et répartissez la garniture au citron dans les fonds de tartelettes refroidis.",
        "Battez les blancs d’œufs dans un bol propre (verre, métal ou céramique) au batteur électrique jusqu’à ce qu’ils moussent, ajoutez le sucre petit à petit et fouettez jusqu’à obtenir des pics fermes.",
        "Étalez ou pochez la meringue sur la garniture au citron en soudant bien les bords à la pâte et enfournez à 165°C (325°F) pendant environ 20–25 minutes jusqu’à ce qu’elle soit dorée.",
        "Laissez refroidir 45–60 minutes à température ambiante, puis réfrigérez sans couvrir au moins 2 heures avant de servir (conservez au frais et consommez sous 2 jours)."
      ]
    }
  },

 {
    id: "banana-chocolate-strawberry-muffins",
    toolKey: "bananaChocolateStrawberryMuffins",
    href: isFrench
      ? "recipe-fr.html?id=banana-chocolate-strawberry-muffins"
      : "recipe.html?id=banana-chocolate-strawberry-muffins",
    categories: [],
    baseUses: 0,
    photo: "img/IMG_8183.JPG",
    photoPosition: "50% 50%",
    photoScale: 1,
    tags: [
      "muffin",
      "muffins",
      "banana",
      "banane",
      "strawberry",
      "fraise",
      "chocolate",
      "chocolat",
      "ganache",
      "baking",
      "dessert"
    ],
    en: {
      title: "Banana Chocolate Strawberry Muffins",
      subtitle:
        "Bakery-style double chocolate muffins made extra moist with mashed bananas, dotted with fresh strawberries, and filled with a silky dark chocolate ganache.",
      meta: "12 muffins - 1h",
      credit: "Preppy Kitchen & Ottolenghi",
      imgAlt: "Banana chocolate strawberry muffins filled with dark chocolate ganache",
      pan: "12-cup muffin tin with paper liners",
      bakeTime: "425°F (220°C) for 6 min, then 350°F (175°C) for 14–16 min",
      servings: 12,
      servingsText: "12 muffins",
      videoUrl: "https://www.instagram.com/reel/DYw8TQdC9X_/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://preppykitchen.com/chocolate-muffins/",
      sourceLabel: "Preppy Kitchen — Original chocolate muffin base",
      decoUrl: "https://ottolenghi.co.uk/pages/recipes/take-home-chocolate-cake",
      decoLabel: "Ottolenghi — Ganache filling base (halved)",
      notes:
        "- Fill up your muffin tin to its brim, this will ensure you have full bakery style muffins. <br>- Leave spacing in between each muffin to allow for expansion. <br>- Move the muffins to a wire rack after 2–3 minutes in the pan so they don't steam and get soggy liners.",
      signOff: "Enjoy! 🍌🍓🍫",
      ingredientGroups: [
        {
          heading: "Muffin Batter",
          items: [
            { name: "All-purpose flour", amount: 210, unit: "g", us: "1 3/4 cups" },
            { name: "Unsweetened cocoa powder", amount: 66, unit: "g", us: "2/3 cup" },
            { name: "Granulated sugar", amount: 200, unit: "g", us: "1 cup" },
            { name: "Baking powder", amount: 1.5, unit: "tsp", us: "1 1/2 tsp" },
            { name: "Baking soda", amount: 1, unit: "tsp", us: "1 tsp" },
            { name: "Salt", amount: 0.75, unit: "tsp", us: "3/4 tsp" },
            { name: "2 large eggs (room temp)", amount: "", unit: "", us: "" },
            { name: "Mashed bananas", amount: 180, unit: "g", us: "3/4 cup" },
            { name: "Whole milk (room temp)", amount: 120, unit: "ml", us: "1/2 cup" },
            { name: "Vegetable oil", amount: 120, unit: "ml", us: "1/2 cup" },
            { name: "Vanilla extract", amount: 2, unit: "tsp", us: "2 tsp" },
            { name: "Semi-sweet chocolate chips (divided)", amount: 360, unit: "g", us: "2 cups" },
            { name: "Fresh strawberries, diced", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Chocolate Ganache Filling (1/2 recipe)",
          items: [
            { name: "Dark chocolate (70%), chopped", amount: 100, unit: "g", us: "3.5 oz" },
            { name: "Double cream", amount: 100, unit: "ml", us: "1/3 cup + 1 tbsp" },
            { name: "Golden syrup", amount: 0.5, unit: "tbsp", us: "1/2 tbsp" },
            { name: "Unsalted butter, softened", amount: 0.5, unit: "tbsp", us: "1/2 tbsp" }
          ]
        }
      ],
      instructions: [
        "Preheat the oven to 425°F (220°C) and line a 12-cup muffin tin with paper liners.",
        "In a large bowl, sift together the flour, cocoa powder, sugar, baking powder, baking soda, and salt, then whisk to combine.",
        "In a separate medium bowl, whisk the eggs, mashed bananas, milk, vegetable oil, and vanilla extract until smooth.",
        "Pour the wet mixture into the dry ingredients and gently fold with a spatula until just combined, leaving a few small streaks of flour.",
        "Fold in 300 g of the chocolate chips and the diced strawberries until evenly distributed.",
        "Divide the batter almost to the top of each liner and scatter the remaining 60 g of chocolate chips over the tops.",
        "Bake at 425°F (220°C) for 6 minutes, then lower the heat to 350°F (175°C) and bake another 14–16 minutes until a toothpick comes out clean from the center.",
        "Let the muffins sit in the pan for 2–3 minutes before moving them to a wire rack to cool completely.",
        "For the ganache filling: heat the double cream until just simmering, then pour over the chopped dark chocolate, golden syrup, and softened butter. Let stand a couple of minutes, whisk until glossy and smooth, let cool slightly to thicken, and pipe or spoon into the center of the cooled muffins."
      ]
    },
    fr: {
      title: "Muffins banane, chocolat et fraises",
      subtitle:
        "Des muffins tout chocolat ultra moelleux à la banane écrasée, parsemés de fraises fraîches et fourrés d’une ganache fondante au chocolat noir.",
      meta: "12 muffins - 1h",
      credit: "Preppy Kitchen & Ottolenghi",
      imgAlt: "Muffins banane chocolat et fraises fourrés à la ganache",
      pan: "Moule à 12 muffins avec caissettes en papier",
      bakeTime: "220°C (425°F) pendant 6 min, puis 175°C (350°F) pendant 14–16 min",
      servings: 12,
      servingsText: "12 muffins",
      videoUrl: "https://www.instagram.com/reel/DYw8TQdC9X_/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      sourceUrl: "https://preppykitchen.com/chocolate-muffins/",
      sourceLabel: "Preppy Kitchen — Recette de base des muffins",
      decoUrl: "https://ottolenghi.co.uk/pages/recipes/take-home-chocolate-cake",
      decoLabel: "Ottolenghi — Base de la ganache (moitié de la recette)",
      notes:
        "- Remplissez vos caissettes à muffins jusqu’au bord pour obtenir des muffins bien dodus. <br>- Laissez un peu d’espace entre chaque muffin pour permettre l’expansion. <br>- Transférez les muffins sur une grille après 2–3 minutes dans le moule afin d’éviter que la vapeur ne ramollisse les muffins.",
      signOff: "Régalez-vous ! 🍌🍓🍫",
      ingredientGroups: [
        {
          heading: "Pâte à muffins",
          items: [
            { name: "Farine tout usage", amount: 210, unit: "g", us: "1 3/4 tasses" },
            { name: "Cacao en poudre non sucré", amount: 66, unit: "g", us: "2/3 tasse" },
            { name: "Sucre en poudre", amount: 200, unit: "g", us: "1 tasse" },
            { name: "Levure chimique", amount: 1.5, unit: "c. à café", us: "1 1/2 c. à café" },
            { name: "Bicarbonate de soude", amount: 1, unit: "c. à café", us: "1 c. à café" },
            { name: "Sel", amount: 0.75, unit: "c. à café", us: "3/4 c. à café" },
            { name: "2 gros œufs (temp. ambiante)", amount: "", unit: "", us: "" },
            { name: "Bananes écrasées", amount: 180, unit: "g", us: "3/4 tasse" },
            { name: "Lait entier (temp. ambiante)", amount: 120, unit: "ml", us: "1/2 tasse" },
            { name: "Huile végétale", amount: 120, unit: "ml", us: "1/2 tasse" },
            { name: "Extrait de vanille", amount: 2, unit: "c. à café", us: "2 c. à café" },
            { name: "Pépites de chocolat noir (divisées)", amount: 360, unit: "g", us: "2 tasses" },
            { name: "Fraises fraîches coupées en dés", amount: "", unit: "", us: "" }
          ]
        },
        {
          heading: "Garniture ganache au chocolat (1/2 recette)",
          items: [
            { name: "Chocolat noir (70 %), haché", amount: 100, unit: "g", us: "3.5 oz" },
            { name: "Crème épaisse / double cream", amount: 100, unit: "ml", us: "1/3 tasse + 1 c. à soupe" },
            { name: "Golden syrup", amount: 0.5, unit: "c. à soupe", us: "1/2 c. à soupe" },
            { name: "Beurre doux mou", amount: 0.5, unit: "c. à soupe", us: "1/2 c. à soupe" }
          ]
        }
      ],
      instructions: [
        "Préchauffez le four à 220°C (425°F) et garnissez un moule à 12 muffins de caissettes en papier.",
        "Dans un grand saladier, tamisez la farine, le cacao, le sucre, la levure chimique, le bicarbonate et le sel, puis mélangez au fouet.",
        "Dans un bol moyen, fouettez les œufs, la banane écrasée, le lait, l’huile végétale et l’extrait de vanille jusqu’à obtenir une préparation homogène.",
        "Versez le mélange liquide dans les ingrédients secs et incorporez délicatement à la spatule en laissant quelques traces de farine.",
        "Ajoutez 300 g de pépites de chocolat et les dés de fraises en mélangeant brièvement pour bien les répartir.",
        "Remplissez chaque caissette presque jusqu’en haut et parsemez des 60 g de pépites de chocolat restants.",
        "Enfournez à 220°C pendant 6 minutes, puis baissez le four à 175°C (350°F) et poursuivez la cuisson 14–16 minutes jusqu’à ce qu’un cure-dent ressorte propre.",
        "Laissez reposer 2–3 minutes dans le moule, puis transférez les muffins sur une grille pour les laisser refroidir complètement.",
        "Pour la ganache : faites frémir la crème et versez-la sur le chocolat noir haché, le golden syrup et le beurre mou. Attendez quelques minutes, fouettez jusqu’à obtenir une texture lisse et brillante, laissez épaissir légèrement puis garnissez le cœur des muffins refroidis."
      ]
    }
  },

  {
    id: "coffee-cinnamon-swirl-cookies",
    toolKey: "coffeeCinnamonSwirlCookies",
    href: isFrench
      ? "recipe-fr.html?id=coffee-cinnamon-swirl-cookies"
      : "recipe.html?id=coffee-cinnamon-swirl-cookies",
    photo: "img/IMG_1876.JPG",
    photoPosition: "50% 50%",
    baseUses: 0,
    categories: [],
    tags: ["coffee", "café", "cinnamon", "cannelle", "cookies", "espresso", "crumble", "streusel", "swirl"],
    en: {
      title: "Coffee Cinnamon Swirl Cookies",
      subtitle:
        "Soft coffee-spiced cookies marbled with a cinnamon swirl paste and topped with a buttery espresso crumble.",
      meta: "12 cookies - chill 1h - 2h",
      credit: "Instagram Reel, emijujuu",
      imgAlt:
        "Coffee cinnamon swirl cookies topped with buttery espresso crumble",
      pan: "Baking sheet lined with parchment paper",
      bakeTime: "11–13 min at 350°F (175°C)",
      servings: 12,
      servingsText: "about 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DfBcMMrM5wc/",
      sourceUrl: "https://www.instagram.com/reel/DW1oNbREV78/",
      sourceLabel: "Instagram Reel, emijujuu",
      notes:
        "- Make a test cookie to check how your crumble bakes, then adjust its consistency to your liking.<br>- Add flaky sea salt on top of the cookies right after they come out of the oven!",
      signOff: "Enjoy! ☕️🍪✨",
      ingredientGroups: [
        {
          heading: "Cookie Dough",
          items: [
            { name: "Unsalted butter, soft", amount: 226, unit: "g", us: "1 cup" },
            { name: "All-purpose flour", amount: 310, unit: "g", us: "2 ½ cups" },
            { name: "Salt", amount: 3, unit: "g", us: "½ tsp" },
            { name: "Baking soda", amount: 6, unit: "g", us: "1 tsp" },
            { name: "Light brown sugar (packed)", amount: 150, unit: "g", us: "¾ cup packed" },
            { name: "White sugar", amount: 50, unit: "g", us: "¼ cup" },
            { name: "Whole egg", amount: 1, unit: "" },
            { name: "Egg yolk", amount: 1, unit: "" },
            { name: "Vanilla extract", amount: 8, unit: "g", us: "2 tsp" },
            { name: "Cinnamon", amount: 3, unit: "g", us: "1 tsp" },
            { name: "Espresso powder", amount: 3, unit: "g", us: "1 tsp" }
          ]
        },
        {
          heading: "Cinnamon Swirl Paste",
          items: [
            { name: "Dark brown sugar", amount: 30, unit: "g", us: "2 tbsp" },
            { name: "Cinnamon", amount: 8, unit: "g", us: "1 tbsp" },
            { name: "Melted butter", amount: 15, unit: "g", us: "1 tbsp" },
            { name: "All-purpose flour", amount: 5, unit: "g", us: "1 tsp" }
          ]
        },
        {
          heading: "Crumble Topping",
          items: [
            { name: "All-purpose flour", amount: 60, unit: "g", us: "½ cup" },
            { name: "Brown sugar", amount: 50, unit: "g", us: "¼ cup" },
            { name: "Cinnamon", amount: 4, unit: "g", us: "1 tsp" },
            { name: "Salt (pinch)", amount: 1, unit: "pinch" },
            { name: "Cold unsalted butter", amount: 55, unit: "g", us: "4 tbsp" },
            { name: "Espresso powder", amount: 3, unit: "g", us: "1 tsp" }
          ]
        }
      ],
      instructions: [
        "<strong>Make the cinnamon swirl paste:</strong> Mix the dark brown sugar, cinnamon, melted butter, and flour together until it forms a thick paste. Set aside.",
        "<strong>Make the crumble topping:</strong> Mix the flour, brown sugar, cinnamon, espresso powder, and a pinch of salt. Cut or rub in the cold butter pieces using a fork or your fingers until crumbly. Set aside.",
        "<strong>Make the cookie dough:</strong> Cream together the soft butter, light brown sugar, and white sugar until smooth. Add the egg, egg yolk, and vanilla extract, and mix well.",
        "In a separate bowl, whisk together the flour, salt, baking soda, cinnamon, and espresso powder.",
        "Fold the dry ingredients into the wet ingredients and mix until just combined.",
        "Dollop the cinnamon swirl paste over the dough and gently fold it in. Do not overmix so you keep a nice marbled look.",
        "Scoop the dough into balls and chill in the fridge for 1 hour. (Note: if the dough feels too wet to scoop right away, chill it first and scoop afterward.)",
        "Preheat the oven to 350°F (175°C) and line a baking sheet with parchment paper.",
        "Gently press down the dough balls on the tray and generously sprinkle the crumble topping over each one.",
        "Bake at 350°F (175°C) for 11–13 minutes depending on cookie size. Let cool before serving."
      ]
    },
    fr: {
      title: "Cookies marbrés café et cannelle",
      subtitle:
        "Des cookies moelleux au café marbrés d’une pâte à la cannelle et garnis d’un crumble croustillant à l’espresso.",
      meta: "12 cookies - chill 1h - 2h",
      credit: "Reel Instagram, emijujuu",
      imgAlt:
        "Cookies marbrés café et cannelle garnis de crumble croustillant à l’espresso",
      pan: "Plaque recouverte de papier cuisson",
      bakeTime: "11–13 min à 175°C (350°F)",
      servings: 12,
      servingsText: "environ 12 cookies",
      videoUrl: "https://www.instagram.com/reel/DfBcMMrM5wc/",
      sourceUrl: "https://www.instagram.com/reel/DW1oNbREV78/",
      sourceLabel: "Reel Instagram, emijujuu",
      notes:
        "- Faites un test en cuisant un seul cookie pour vérifier la tenue du crumble, puis ajustez sa texture selon vos goûts.<br>- Ajoutez de la fleur de sel sur le dessus à la sortie du four !",
      signOff: "Régalez-vous ! ☕️🍪✨",
      ingredientGroups: [
        {
          heading: "Pâte à cookies",
          items: [
            { name: "Beurre doux mou", amount: 226, unit: "g", us: "1 tasse" },
            { name: "Farine tout usage", amount: 310, unit: "g", us: "2 ½ tasses" },
            { name: "Sel", amount: 3, unit: "g", us: "½ c. à café" },
            { name: "Bicarbonate de soude", amount: 6, unit: "g", us: "1 c. à café" },
            { name: "Cassonade claire (tassée)", amount: 150, unit: "g", us: "¾ tasse tassée" },
            { name: "Sucre blanc", amount: 50, unit: "g", us: "¼ tasse" },
            { name: "Œuf entier", amount: 1, unit: "" },
            { name: "Jaune d’œuf", amount: 1, unit: "" },
            { name: "Extrait de vanille", amount: 8, unit: "g", us: "2 c. à café" },
            { name: "Cannelle", amount: 3, unit: "g", us: "1 c. à café" },
            { name: "Café espresso en poudre", amount: 3, unit: "g", us: "1 c. à café" }
          ]
        },
        {
          heading: "Pâte marbrée à la cannelle",
          items: [
            { name: "Cassonade foncée", amount: 30, unit: "g", us: "2 c. à soupe" },
            { name: "Cannelle", amount: 8, unit: "g", us: "1 c. à soupe" },
            { name: "Beurre fondu", amount: 15, unit: "g", us: "1 c. à soupe" },
            { name: "Farine tout usage", amount: 5, unit: "g", us: "1 c. à café" }
          ]
        },
        {
          heading: "Crumble",
          items: [
            { name: "Farine tout usage", amount: 60, unit: "g", us: "½ tasse" },
            { name: "Cassonade", amount: 50, unit: "g", us: "¼ tasse" },
            { name: "Cannelle", amount: 4, unit: "g", us: "1 c. à café" },
            { name: "Sel (pincée)", amount: 1, unit: "pincée" },
            { name: "Beurre doux froid", amount: 55, unit: "g", us: "4 c. à soupe" },
            { name: "Café espresso en poudre", amount: 3, unit: "g", us: "1 c. à café" }
          ]
        }
      ],
      instructions: [
        "<strong>Préparez la pâte marbrée à la cannelle :</strong> Mélangez la cassonade foncée, la cannelle, le beurre fondu et la farine jusqu’à obtenir une pâte épaisse. Réservez.",
        "<strong>Préparez le crumble :</strong> Mélangez la farine, la cassonade, la cannelle, le café espresso en poudre et une pincée de sel. Incorporez le beurre froid coupé en morceaux à la fourchette ou du bout des doigts jusqu’à obtenir une texture sableuse. Réservez.",
        "<strong>Préparez la pâte à cookies :</strong> Fouettez le beurre mou, la cassonade claire et le sucre blanc jusqu’à obtenir un mélange lisse. Ajoutez l’œuf, le jaune d’œuf et l’extrait de vanille, puis mélangez bien.",
        "Dans un autre bol, mélangez la farine, le sel, le bicarbonate de soude, la cannelle et le café espresso en poudre.",
        "Incorporez les ingrédients secs aux ingrédients humides jusqu’à ce que la pâte soit juste homogène.",
        "Déposez des cuillerées de pâte à la cannelle sur la pâte à cookies et incorporez délicatement. Ne mélangez pas trop pour garder un joli effet marbré.",
        "Formez des boules de pâte et laissez reposer au réfrigérateur pendant 1 heure. (Note : si la pâte est trop molle, laissez-la d’abord refroidir avant de former les boules.)",
        "Préchauffez le four à 175°C (350°F) et tapissez une plaque de papier cuisson.",
        "Aplatissez légèrement les boules de pâte sur la plaque et parsemez généreusement de crumble.",
        "Enfournez à 175°C (350°F) pendant 11 à 13 minutes selon la taille. Laissez refroidir avant de déguster."
      ]
    }
  }
];

function escapeAttr(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getLocalizedRecipe(recipe) {
  const localized = isFrench ? recipe.fr : recipe.en;
  return {
    id: recipe.id,
    categories: recipe.categories || [],
    baseUses: recipe.baseUses || 0,
    photo: recipe.photo || "",
    photoPosition: recipe.photoPosition || "50% 50%",
    photoScale: Number(recipe.photoScale) || 1,
    href: isFrench ? `recipe-fr.html?id=${recipe.id}` : `recipe.html?id=${recipe.id}`,
    title: localized.title,
    subtitle: localized.subtitle,
    meta: localized.meta || "",
    credit: localized.credit || "",
    imgAlt: localized.imgAlt,
    pan: localized.pan,
    bakeTime: localized.bakeTime || "",
    servings: localized.servings || 0,
    servingsText: localized.servingsText,
    videoUrl: localized.videoUrl || "",
    sourceUrl: localized.sourceUrl || "",
    sourceLabel: localized.sourceLabel || "",
    decoUrl: localized.decoUrl || "",
    decoLabel: localized.decoLabel || "",
    ingredientGroups: localized.ingredientGroups || [],
    instructions: localized.instructions || [],
    notes: localized.notes || "",
    signOff: localized.signOff || ""
  };
}

const LATEST_RECIPE_COUNT = 3;

function getAllLocalizedRecipes() {
  return recipeCatalog.map(getLocalizedRecipe);
}

function getLatestRecipes(limit = LATEST_RECIPE_COUNT) {
  return getAllLocalizedRecipes().slice(0, limit);
}

function getLatestRecipeIds(allRecipes = getAllLocalizedRecipes()) {
  return new Set(allRecipes.slice(0, LATEST_RECIPE_COUNT).map((r) => r.id));
}

// --- Usage Tracking for Top 6 Popular Recipes ---

// --- Usage Tracking for Top 6 Popular Recipes ---
const USAGE_STORAGE_KEY = "juju_recipe_usage_counts";
const MAX_POPULAR_RECIPES = 6;

function loadUsageCounts() {
  try {
    const raw = localStorage.getItem(USAGE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveUsageCounts(counts) {
  try {
    localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function getRecipeUses(recipe) {
  const counts = loadUsageCounts();
  const stored = Number(counts[recipe.id]) || 0;
  return (Number(recipe.baseUses) || 0) + stored;
}

function recordRecipeUse(recipeId) {
  if (!recipeId) return;
  const counts = loadUsageCounts();
  counts[recipeId] = (Number(counts[recipeId]) || 0) + 1;
  saveUsageCounts(counts);
  renderPopularRecipes();
  renderRecipesHub(false);
}

function getTopPopularRecipes() {
  return getAllLocalizedRecipes()
    .map((recipe) => ({ ...recipe, uses: getRecipeUses(recipe) }))
    .filter((recipe) => recipe.uses > 0)
    .sort((a, b) => b.uses - a.uses)
    .slice(0, MAX_POPULAR_RECIPES);
}

function formatClean(value) {
  return Number(value.toFixed(2)).toString();
}

function bindEvents(elements, handler) {
  elements.forEach((el) => {
    if (!el) return;
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  });
}

// --- Recently Viewed ("Mes dernières recettes") Tracking ---
const RECENT_STORAGE_KEY = `juju_recent_recipes_${langKey}`;

function getRecentGrid() {
  return document.getElementById("recent-recipes-grid");
}

function getNoRecentMsg() {
  return document.getElementById("no-recent-msg");
}

function loadRecentRecipes() {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecentRecipe(item) {
  const current = loadRecentRecipes().filter((entry) => entry.href !== item.href);
  current.unshift(item);
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(current.slice(0, 3)));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function attachRecentClickListeners(root = document) {
  if (!root) return;
  root.querySelectorAll(".card-link").forEach((link) => {
    if (link.closest("#recent-recipes-grid") || link.dataset.recentBound) return;
    link.dataset.recentBound = "true";
    link.addEventListener("click", () => {
      const card = link.querySelector(".card");
      const titleEl = card ? card.querySelector("h3") : null;
      const metaEl = card ? card.querySelector("p:not(.credit)") : null;
      const creditEl = card ? card.querySelector(".credit") : null;
      const imgEl = card ? card.querySelector("img") : null;
      const placeholderEl = card ? card.querySelector(".photo-placeholder") : null;

      const rawCredit = creditEl
        ? creditEl.textContent.replace(/^Source\s*:/i, "").trim()
        : "";

      const href = link.getAttribute("href") || "#";
      const allRecipes = getAllLocalizedRecipes();
      const matchedCatalog =
        allRecipes.find((r) => r.id === link.dataset.recipeId) ||
        allRecipes.find((r) => r.href === href);

      if (matchedCatalog) {
        recordRecipeUse(matchedCatalog.id);
      }

      saveRecentRecipe({
        id: matchedCatalog ? matchedCatalog.id : "",
        href,
        title: matchedCatalog ? matchedCatalog.title : titleEl ? titleEl.textContent.trim() : "",
        meta: matchedCatalog ? matchedCatalog.meta : metaEl ? metaEl.textContent.trim() : "",
        credit: matchedCatalog ? matchedCatalog.credit : rawCredit,
        photo: matchedCatalog
          ? matchedCatalog.photo
          : imgEl
            ? imgEl.getAttribute("src")
            : "",
        imgSrc: matchedCatalog
          ? matchedCatalog.photo
          : imgEl
            ? imgEl.getAttribute("src")
            : "",
        imgAlt: matchedCatalog
          ? matchedCatalog.imgAlt
          : imgEl
            ? imgEl.getAttribute("alt")
            : "",
        photoPosition: matchedCatalog ? matchedCatalog.photoPosition : "center 75%",
        photoScale: matchedCatalog ? matchedCatalog.photoScale : 1,
        placeholderText: placeholderEl ? placeholderEl.textContent.trim() : ""
      });
    });
  });
}

// --- Card Rendering & Sections ---
let activeFilter = "all";

function createRecipeCardHTML(item, isPopularSlot = false, isLatestSlot = false) {
  const src = item.photo || item.imgSrc || "";
  const pos = item.photoPosition || "center 75%";
  const scale = Number(item.photoScale) || 1;
  const fallbackLabel = isFrench ? "Ta photo" : "Your photo";
  const mediaHtml = src
    ? `<div class="card-photo-box"><img src="${escapeAttr(src)}" alt="${escapeAttr(item.imgAlt || item.title)}" class="card-photo" style="object-position: ${escapeAttr(pos)}; transform: scale(${scale}); transform-origin: ${escapeAttr(pos)};" onerror="this.outerHTML='<div class=\\'photo-placeholder\\'>${escapeAttr(fallbackLabel)}</div>'"></div>`
    : `<div class="card-photo-box"><div class="photo-placeholder">${escapeAttr(fallbackLabel)}</div></div>`;

  const displayCats = new Set(item.categories || []);
  if (isPopularSlot) {
    displayCats.add("popular");
  }
  if (isLatestSlot) {
    displayCats.add("latest");
  }

  const badges = [...displayCats]
    .filter((cat) => i18n.badgeLabels[cat])
    .map((cat) => `<span class="card-badge">${i18n.badgeLabels[cat]}</span>`)
    .join("");

  const badgesHtml = badges ? `<div class="card-badges">${badges}</div>` : "";
  const creditHtml = item.credit
    ? `<p class="credit">${i18n.sourcePrefix} ${item.credit}</p>`
    : "";

  return `
    <a href="${escapeAttr(item.href)}" class="card-link" data-recipe-id="${escapeAttr(item.id || "")}">
      <article class="card">
        ${mediaHtml}
        <h3>${item.title}</h3>
        ${badgesHtml}
        ${item.meta ? `<p>${item.meta}</p>` : ""}
        ${creditHtml}
      </article>
    </a>
  `;
}

function renderPopularRecipes() {
  const popularRecipesSection = document.getElementById("popular-recipes");
  const popularRecipesGrid = document.getElementById("popular-recipes-grid");
  if (!popularRecipesGrid) return;

  const topPopular = getTopPopularRecipes();

  if (topPopular.length === 0) {
    if (popularRecipesSection) popularRecipesSection.style.display = "none";
    popularRecipesGrid.innerHTML = "";
    return;
  }

  if (popularRecipesSection) popularRecipesSection.style.display = "";
  popularRecipesGrid.innerHTML = topPopular
    .map((item) => createRecipeCardHTML(item, true))
    .join("");
  attachRecentClickListeners(popularRecipesGrid);
}

function renderHomeSections() {
  const latestGrid = document.getElementById("latest-recipes");
  const favGrid = document.getElementById("fav-recipes-grid");
  const allRecipes = getAllLocalizedRecipes();
  const latestIds = new Set(allRecipes.slice(0, 3).map((r) => r.id));

  if (latestGrid) {
    const latest = allRecipes.slice(0, 3);
    latestGrid.innerHTML = latest
      .map((item) => createRecipeCardHTML(item, false, latestIds.has(item.id)))
      .join("");
    attachRecentClickListeners(latestGrid);
  }

  if (favGrid) {
  const latestIds = new Set(allRecipes.slice(0, 3).map((r) => r.id));
  const favoriteIds = [
    // Replace these with exact `id` strings from your recipeCatalog
    "brownie-cookies",
    "coffee-caramel-mocha-cupcakes",
    "brown-butter-dark-chocolate-chip-cookies"
  ];
  const byId = new Map(allRecipes.map((r) => [r.id, r]));
  const favs = favoriteIds
    .map((id) => byId.get(id))
    .filter(Boolean)
    .slice(0, 3);

  favGrid.innerHTML = favs
    .map((item) => createRecipeCardHTML(item, false, latestIds.has(item.id)))
    .join("");
  attachRecentClickListeners(favGrid);
}
}

function renderRecipesHub(scrollToResults = false) {
  const allRecipesGrid = document.getElementById("all-recipes-grid");
  const latestGrid = document.getElementById("latest-recipes-grid");
  const recipeSearchInput = document.getElementById("recipe-search-input");
  const noRecipesFoundMsg = document.getElementById("no-recipes-found");
  if (!allRecipesGrid && !latestGrid) return;

  const query = recipeSearchInput ? recipeSearchInput.value.trim().toLowerCase() : "";
  const allRecipes = getAllLocalizedRecipes();
  const latestIds = getLatestRecipeIds(allRecipes);
  const popularIds = new Set(getTopPopularRecipes().map((r) => r.id));
  const recentEntries = loadRecentRecipes();
  const recentIds = new Set(recentEntries.map((r) => r.id).filter(Boolean));
  const recentHrefs = new Set(recentEntries.map((r) => r.href).filter(Boolean));

  if (latestGrid) {
    const latestItems = getLatestRecipes(LATEST_RECIPE_COUNT);
    latestGrid.innerHTML = latestItems
      .map((item) => createRecipeCardHTML(item, popularIds.has(item.id), true))
      .join("");
    attachRecentClickListeners(latestGrid);
  }

  if (!allRecipesGrid) return;

  const isRecentMatch = (recipe) =>
    recentIds.has(recipe.id) || recentHrefs.has(recipe.href);

  const filtered = allRecipes
    .filter((recipe) => {
      const cats = recipe.categories || [];
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "favorite" &&
          (cats.includes("favorite") || popularIds.has(recipe.id))) ||
        (activeFilter === "latest" && latestIds.has(recipe.id)) ||
        (activeFilter === "recent" && isRecentMatch(recipe));

      if (!matchesFilter) return false;
      if (!query) return true;

      const haystack = [
        recipe.title,
        recipe.subtitle,
        recipe.meta,
        recipe.credit,
        ...(recipe.tags || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    })
    .sort((a, b) => {
      if (activeFilter !== "recent") return 0;
      const indexA = recentEntries.findIndex(
        (entry) => (entry.id && entry.id === a.id) || (entry.href && entry.href === a.href)
      );
      const indexB = recentEntries.findIndex(
        (entry) => (entry.id && entry.id === b.id) || (entry.href && entry.href === b.href)
      );
      return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
    });

  if (filtered.length === 0) {
    allRecipesGrid.innerHTML = "";
    if (noRecipesFoundMsg) {
      noRecipesFoundMsg.style.display = "block";
      if (scrollToResults) {
        noRecipesFoundMsg.scrollIntoView({ behavior: "instant", block: "nearest" });
      }
    }
    return;
  }

  if (noRecipesFoundMsg) noRecipesFoundMsg.style.display = "none";
  allRecipesGrid.innerHTML = filtered
    .map((item) => createRecipeCardHTML(item, popularIds.has(item.id), latestIds.has(item.id)))
    .join("");
  attachRecentClickListeners(allRecipesGrid);

  if (scrollToResults) {
    const firstMatch = allRecipesGrid.querySelector(".card-link");
    if (firstMatch) {
      firstMatch.scrollIntoView({ behavior: "instant", block: "nearest" });
    }
  }
}

function renderRecentRecipes() {
  const recentGrid = getRecentGrid();
  const noRecentMsg = getNoRecentMsg();
  if (!recentGrid) return;

  const items = loadRecentRecipes();
  if (items.length === 0) {
    recentGrid.innerHTML = "";
    if (noRecentMsg) noRecentMsg.style.display = "";
    return;
  }

  const allRecipes = getAllLocalizedRecipes();
  const latestIds = getLatestRecipeIds(allRecipes);
  const byId = new Map(allRecipes.map((r) => [r.id, r]));
  const byHref = new Map(allRecipes.map((r) => [r.href, r]));

  const hydratedItems = items.map((item) => {
    const fresh =
      (item.id && byId.get(item.id)) ||
      (item.href && byHref.get(item.href));
    if (!fresh) return item;
    return {
      ...item,
      id: fresh.id || item.id,
      href: fresh.href || item.href,
      title: fresh.title || item.title,
      meta: fresh.meta || item.meta,
      credit: fresh.credit || item.credit,
      photo: fresh.photo || item.photo || item.imgSrc,
      imgSrc: fresh.photo || item.imgSrc || item.photo,
      imgAlt: fresh.imgAlt || item.imgAlt,
      photoPosition: fresh.photoPosition || item.photoPosition || "center 75%",
      photoScale: fresh.photoScale || item.photoScale || 1
    };
  });

  if (noRecentMsg) noRecentMsg.style.display = "none";
  recentGrid.innerHTML = hydratedItems
    .map((item) => createRecipeCardHTML(item, false, latestIds.has(item.id)))
    .join("");
  attachRecentClickListeners(recentGrid);
}

// --- Tool 1: Measurement Converter ---
const GRAMS_PER_CUP = {
  butter: 227,
  flour: 125,
  sugar: 200,
  "brown-sugar": 213,
  milk: 240
};

const VOLUME_TO_CUPS = {
  cup: 1,
  tbsp: 1 / 16,
  tsp: 1 / 48
};

const GRAMS_PER_OZ = 28.3495;

const ingredientSelect = document.getElementById("ingredient-select");
const convAmount = document.getElementById("conv-amount");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const convResult = document.getElementById("conv-result");

function convertUnits(amount, from, to, gramsPerCup) {
  let grams;
  if (from === "g") {
    grams = amount;
  } else if (from === "oz") {
    grams = amount * GRAMS_PER_OZ;
  } else {
    grams = amount * VOLUME_TO_CUPS[from] * gramsPerCup;
  }

  if (to === "g") return grams;
  if (to === "oz") return grams / GRAMS_PER_OZ;
  return grams / gramsPerCup / VOLUME_TO_CUPS[to];
}

function updateConverter() {
  if (!ingredientSelect || !convAmount || !fromUnit || !toUnit || !convResult) return;

  const amount = parseFloat(convAmount.value);
  const perCup = GRAMS_PER_CUP[ingredientSelect.value];
  const from = fromUnit.value;
  const to = toUnit.value;

  if (Number.isNaN(amount) || amount < 0 || !perCup) {
    convResult.textContent = `${i18n.about} 0`;
    return;
  }

  const output = convertUnits(amount, from, to, perCup);
  const label = i18n.units[to] || to;
  convResult.textContent = `${i18n.about} ${formatClean(output)} ${label}`;
}

bindEvents([ingredientSelect, convAmount, fromUnit, toUnit], updateConverter);
updateConverter();

// --- Tool 2 & Tool 5: Built Automatically from recipeCatalog ---
function buildRecipeDataMap() {
  const map = {};
  const list = typeof getAllLocalizedRecipes === "function" ? getAllLocalizedRecipes() : [];

  list.forEach((recipe, index) => {
    const key = recipe.toolKey || recipe.id || `recipe-${index}`;
    const groups = (recipe.ingredientGroups || []).map((group) => ({
      heading: group.heading || group.title || group.label || "",
      items: group.items || []
    }));

    map[key] = {
      id: recipe.id,
      toolKey: key,
      title: recipe.title || key,
      servings: Number(recipe.servings) || 1,
      pan: recipe.pan || "/",
      ingredientGroups: groups,
      ingredients: groups.flatMap((group) => group.items)
    };
  });

  return map;
}

const recipeData = buildRecipeDataMap();

const recipeSelect = document.getElementById("recipe-select");
const panRecipeSelect = document.getElementById("pan-recipe-select");
const origServingsInput = document.getElementById("orig-servings");
const panSizeInput = document.getElementById("pan-size");
const targetServingsInput = document.getElementById("target-servings");
const scaleFactorDisplay = document.getElementById("scale-factor-display");
const scaledIngredientsList = document.getElementById("scaled-ingredients");

function populateRecipeDropdowns() {
  const recipes = typeof getAllLocalizedRecipes === "function" ? getAllLocalizedRecipes() : [];

  const getOptionHtml = (r, index) => {
    const key = r.toolKey || r.id || `recipe-${index}`;
    const title = r.title || key;
    return `<option value="${key}">${title}</option>`;
  };

  if (recipeSelect) {
    const currentVal = recipeSelect.value;
    recipeSelect.innerHTML = recipes.map(getOptionHtml).join("");
    if (currentVal && recipeData[currentVal]) {
      recipeSelect.value = currentVal;
    }
  }

  if (panRecipeSelect) {
    const currentPanVal = panRecipeSelect.value || "none";
    const noneLabel = typeof isFrench !== "undefined" && isFrench ? "— Aucune recette —" : "— None —";
    panRecipeSelect.innerHTML =
      `<option value="none">${noneLabel}</option>` +
      recipes.map(getOptionHtml).join("");
    if (currentPanVal === "none" || recipeData[currentPanVal]) {
      panRecipeSelect.value = currentPanVal;
    }
  }
}

function formatScaledLine(item, multiplier) {
  const scaledAmount =
    item.amount !== "" && item.amount !== undefined
      ? formatClean(Number(item.amount) * multiplier)
      : "";
  const unitText = item.unit ? ` ${item.unit}` : "";
  const prefix = scaledAmount ? `${scaledAmount}${unitText} ` : "";
  return `<li><strong>${prefix}</strong>${item.name}</li>`;
}

function renderScaledIngredients(listEl, recipeOrItems, multiplier) {
  if (!listEl) return;

  const groups = Array.isArray(recipeOrItems)
    ? [{ heading: "", items: recipeOrItems }]
    : (recipeOrItems.ingredientGroups && recipeOrItems.ingredientGroups.length
        ? recipeOrItems.ingredientGroups
        : [{ heading: "", items: recipeOrItems.ingredients || [] }]);

  listEl.innerHTML = groups
    .map((group) => {
      const headingHtml = group.heading
        ? `<li class="resizer-group-heading"><strong>${group.heading}</strong></li>`
        : "";
      const itemsHtml = (group.items || [])
        .map((item) => formatScaledLine(item, multiplier))
        .join("");
      return headingHtml + itemsHtml;
    })
    .join("");
}

function updateRecipeResizer(resetTarget = false, trackUse = false) {
  if (
    !recipeSelect ||
    !origServingsInput ||
    !panSizeInput ||
    !targetServingsInput ||
    !scaleFactorDisplay ||
    !scaledIngredientsList
  ) {
    return;
  }

  const recipe = recipeData[recipeSelect.value];
  if (!recipe) return;

  origServingsInput.value = recipe.servings;
  panSizeInput.value = recipe.pan || "/";

  if (resetTarget) {
    targetServingsInput.value = recipe.servings;
  }

  const target = parseFloat(targetServingsInput.value);
  if (Number.isNaN(target) || target <= 0) {
    scaleFactorDisplay.textContent = "—";
    scaledIngredientsList.innerHTML = "";
    return;
  }

  const multiplier = target / recipe.servings;
  scaleFactorDisplay.textContent =
    multiplier >= 1
      ? `${i18n.multiplyBy} ${formatClean(multiplier)}`
      : `${i18n.divideBy} ${formatClean(recipe.servings / target)}`;

  renderScaledIngredients(scaledIngredientsList, recipe, multiplier);

  if (trackUse && recipe.id) {
    recordRecipeUse(recipe.id);
  }
}

if (recipeSelect) {
  recipeSelect.addEventListener("change", () => updateRecipeResizer(true, true));
}
if (targetServingsInput) {
  targetServingsInput.addEventListener("input", () => updateRecipeResizer(false, true));
}

// Initialize resizer on load
populateRecipeDropdowns();
updateRecipeResizer(true, false);

// --- Tool 3: Oven Temperature Guide ---
const ovenTemp = document.getElementById("oven-temp");
const ovenFrom = document.getElementById("oven-from");
const ovenTo = document.getElementById("oven-to");
const ovenResult = document.getElementById("oven-result");

function convertTemperature(temp, from, to) {
  if (from === to) return temp;
  if (from === "c" && to === "f") return (temp * 9) / 5 + 32;
  if (from === "f" && to === "c") return ((temp - 32) * 5) / 9;
  return temp;
}

function updateOven() {
  if (!ovenTemp || !ovenFrom || !ovenTo || !ovenResult) return;

  const temp = parseFloat(ovenTemp.value);
  const from = ovenFrom.value;
  const to = ovenTo.value;

  if (Number.isNaN(temp)) {
    ovenResult.textContent = `${i18n.about} —`;
    return;
  }

  const converted = convertTemperature(temp, from, to);
  const symbol = to === "c" ? "°C" : "°F";
  ovenResult.textContent = `${i18n.about} ${formatClean(converted)} ${symbol}`;
}

bindEvents([ovenTemp, ovenFrom, ovenTo], updateOven);
updateOven();

// --- Tool 4: Cake Pricing Guide ---
const cakeIngredientsCost = document.getElementById("cake-ingredients-cost");
const cakeHours = document.getElementById("cake-hours");
const cakeHourlyRate = document.getElementById("cake-hourly-rate");
const cakeMarkup = document.getElementById("cake-markup");
const cakePriceResult = document.getElementById("cake-price-result");

function updateCakePricing() {
  if (
    !cakeIngredientsCost ||
    !cakeHours ||
    !cakeHourlyRate ||
    !cakeMarkup ||
    !cakePriceResult
  ) {
    return;
  }

  const materials = Math.max(0, parseFloat(cakeIngredientsCost.value) || 0);
  const hours = Math.max(0, parseFloat(cakeHours.value) || 0);
  const rate = Math.max(0, parseFloat(cakeHourlyRate.value) || 0);
  const bufferPct = Math.max(0, parseFloat(cakeMarkup.value) || 0);

  const baseCost = materials + hours * rate;
  const finalPrice = baseCost * (1 + bufferPct / 100);

  cakePriceResult.textContent = `${i18n.about} ${formatClean(finalPrice)}`;
}

bindEvents(
  [cakeIngredientsCost, cakeHours, cakeHourlyRate, cakeMarkup],
  updateCakePricing
);
updateCakePricing();

// --- Tool 5: Pan Size Converter ---
const panFrom = document.getElementById("pan-from");
const panTo = document.getElementById("pan-to");
const panResult = document.getElementById("pan-result");
const panHint = document.getElementById("pan-hint");
const panScaledIngredients = document.getElementById("pan-scaled-ingredients");

const PAN_CATALOG = [
  { value: "round-4", labelEn: "4-inch round (10 cm)", labelFr: "Moule rond 10 cm (4 po)", area: Math.PI * 2 * 2 },
  { value: "round-6", labelEn: "6-inch round (15 cm)", labelFr: "Moule rond 15 cm (6 po)", area: Math.PI * 3 * 3 },
  { value: "round-7", labelEn: "7-inch round (18 cm)", labelFr: "Moule rond 18 cm (7 po)", area: Math.PI * 3.5 * 3.5 },
  { value: "round-8", labelEn: "8-inch round (20 cm)", labelFr: "Moule rond 20 cm (8 po)", area: Math.PI * 4 * 4 },
  { value: "round-9", labelEn: "9-inch round (23 cm)", labelFr: "Moule rond 23 cm (9 po)", area: Math.PI * 4.5 * 4.5 },
  { value: "round-10", labelEn: "10-inch round (25 cm)", labelFr: "Moule rond 25 cm (10 po)", area: Math.PI * 5 * 5 },
  { value: "square-8", labelEn: "8×8-inch square (20×20 cm)", labelFr: "Moule carré 20×20 cm (8×8 po)", area: 8 * 8 },
  { value: "square-9", labelEn: "9×9-inch square (23×23 cm)", labelFr: "Moule carré 23×23 cm (9×9 po)", area: 9 * 9 },
  { value: "loaf-8.5x4.5", labelEn: "8.5×4.5-inch loaf (21×11 cm)", labelFr: "Moule à cake 21×11 cm (8,5×4,5 po)", area: 8.5 * 4.5 },
  { value: "loaf-9x5", labelEn: "9×5-inch loaf (23×13 cm)", labelFr: "Moule à cake 23×13 cm (9×5 po)", area: 9 * 5 },
  { value: "rect-9x13", labelEn: "9×13-inch rectangular (23×33 cm)", labelFr: "Moule rectangulaire 23×33 cm (9×13 po)", area: 9 * 13 },
  { value: "sheet-quarter", labelEn: "Quarter sheet pan (9×13 in / 23×33 cm)", labelFr: "Plaque quart (23×33 cm)", area: 9 * 13 }
];

const PAN_AREAS = Object.fromEntries(
  PAN_CATALOG.map((pan) => [pan.value, pan.area])
);

function populatePanDropdowns() {
  if (!panFrom || !panTo) return;
  const prevFrom = panFrom.value || "round-8";
  const prevTo = panTo.value || "round-9";
  const french = typeof isFrench !== "undefined" && isFrench;

  const optionsHtml = PAN_CATALOG.map(
    (pan) => `<option value="${pan.value}">${french ? pan.labelFr : pan.labelEn}</option>`
  ).join("");

  panFrom.innerHTML = optionsHtml;
  panTo.innerHTML = optionsHtml;

  panFrom.value = PAN_AREAS[prevFrom] ? prevFrom : "round-8";
  panTo.value = PAN_AREAS[prevTo] ? prevTo : "round-9";
}

function updatePanConverter(trackUse = false) {
  if (!panFrom || !panTo || !panResult || !panHint) return;

  const fromArea = PAN_AREAS[panFrom.value];
  const toArea = PAN_AREAS[panTo.value];
  if (!fromArea || !toArea) return;

  const multiplier = toArea / fromArea;
  const rounded = Math.round(multiplier * 100) / 100;
  panResult.textContent = `× ${rounded}`;

  if (rounded === 1) {
    panHint.textContent = i18n.samePan;
  } else if (rounded > 1) {
    panHint.textContent = i18n.scaleUpPan(rounded);
  } else {
    panHint.textContent = i18n.scaleDownPan(rounded);
  }

  const selectedKey = panRecipeSelect ? panRecipeSelect.value : "none";
  if (panScaledIngredients) {
    const recipe = recipeData[selectedKey];
    if (!recipe) {
      panScaledIngredients.innerHTML = "";
    } else {
      renderScaledIngredients(panScaledIngredients, recipe, multiplier);
    }
  }

  if (trackUse && selectedKey !== "none" && recipeData[selectedKey]?.id) {
    recordRecipeUse(recipeData[selectedKey].id);
  }
}

bindEvents([panRecipeSelect, panFrom, panTo], () => updatePanConverter(true));

// Initialize pan converter on load
populatePanDropdowns();
updatePanConverter(false);

// --- Tool 6: Baker's Percentages Calculator ---
const bpFlour = document.getElementById("bp-flour");
const bpHydration = document.getElementById("bp-hydration");
const bpSalt = document.getElementById("bp-salt");
const bpYeast = document.getElementById("bp-yeast");
const bpFat = document.getElementById("bp-fat");
const bpTotalWeight = document.getElementById("bp-total-weight");
const bpIngredientsList = document.getElementById("bp-ingredients-list");

function updateBakersPercentages() {
  if (
    !bpFlour ||
    !bpHydration ||
    !bpSalt ||
    !bpYeast ||
    !bpFat ||
    !bpTotalWeight ||
    !bpIngredientsList
  ) {
    return;
  }

  const flour = Math.max(0, parseFloat(bpFlour.value) || 0);
  const waterPct = Math.max(0, parseFloat(bpHydration.value) || 0);
  const saltPct = Math.max(0, parseFloat(bpSalt.value) || 0);
  const yeastPct = Math.max(0, parseFloat(bpYeast.value) || 0);
  const fatPct = Math.max(0, parseFloat(bpFat.value) || 0);

  const water = flour * (waterPct / 100);
  const salt = flour * (saltPct / 100);
  const yeast = flour * (yeastPct / 100);
  const fat = flour * (fatPct / 100);
  const total = flour + water + salt + yeast + fat;

  bpTotalWeight.textContent = `${i18n.total}: ${formatClean(total)} g`;

  const lines = [
    `${i18n.flour} (100%): ${formatClean(flour)} g`,
    `${i18n.water} (${formatClean(waterPct)}%): ${formatClean(water)} g`,
    `${i18n.salt} (${formatClean(saltPct)}%): ${formatClean(salt)} g`,
    `${i18n.yeast} (${formatClean(yeastPct)}%): ${formatClean(yeast)} g`
  ];

  if (fatPct > 0) {
    lines.push(`${i18n.extras} (${formatClean(fatPct)}%): ${formatClean(fat)} g`);
  }

  bpIngredientsList.innerHTML = lines.map((line) => `<li>${line}</li>`).join("");
}

bindEvents([bpFlour, bpHydration, bpSalt, bpYeast, bpFat], updateBakersPercentages);
updateBakersPercentages();

// --- Optional Automatic Recipe Page Renderer ---
function renderDynamicRecipePage() {
  const mountEl = document.getElementById("dynamic-recipe-card");
  if (!mountEl) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id") || mountEl.dataset.recipeId || "";
  const allRecipes = getAllLocalizedRecipes();
  const recipe =
    allRecipes.find((r) => r.id === requestedId) ||
    allRecipes.find((r) => r.href.includes(window.location.pathname.split("/").pop())) ||
    allRecipes[0];

  if (!recipe) {
    mountEl.innerHTML = `<p>${i18n.recipeNotFound}</p>`;
    return;
  }

  function updateRecipeLanguageSwitch(recipeId) {
    const navLinks = document.querySelectorAll(".navbar nav a");
    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const text = link.textContent.trim().toLowerCase();
      if (href.startsWith("recipe-fr.html") || text.includes("français")) {
        link.setAttribute("href", `recipe-fr.html?id=${recipeId}`);
      } else if (
        (href.startsWith("recipe.html") || href.startsWith("recipes.html")) &&
        (text.includes("english") || text === "en")
      ) {
        link.setAttribute("href", `recipe.html?id=${recipeId}`);
      }
    });
  }

  updateRecipeLanguageSwitch(recipe.id);
  recordRecipeUse(recipe.id);

  const videoHtml = recipe.videoUrl
    ? `<a href="${recipe.videoUrl}" target="_blank" rel="noopener noreferrer" class="rc-video-link">${i18n.watchVideo}</a>`
    : "";

  const sourceHtml = recipe.sourceUrl
    ? `<p class="rc-source">${i18n.inspirationPrefix} <a href="${recipe.sourceUrl}" target="_blank" rel="noopener noreferrer" class="rc-credit-link">${recipe.sourceLabel}</a></p>`
    : "";

  const decoHtml = recipe.decoUrl
    ? `<p class="rc-source"><a href="${recipe.decoUrl}" target="_blank" rel="noopener noreferrer" class="rc-credit-link">${recipe.decoLabel}</a></p>`
    : "";

  const photoHtml = recipe.photo
    ? `<figure class="rc-photo-box"><img src="${recipe.photo}" alt="${recipe.imgAlt}" class="rc-photo" style="object-position: ${recipe.photoPosition}; transform: scale(${recipe.photoScale}); transform-origin: ${recipe.photoPosition};"></figure>`
    : "";

  const buildIngredientGroups = (mode) =>
    recipe.ingredientGroups
      .map((group) => {
        const itemsHtml = (group.items || [])
          .map((ing) => {
            let prefix = "";
            if (mode === "us" && ing.us) {
              prefix = `${ing.us} `;
            } else {
              const amountText =
                ing.amount !== undefined && ing.amount !== ""
                  ? `${formatClean(ing.amount)}`
                  : "";
              const unitText = ing.unit ? ` ${ing.unit}` : "";
              prefix = amountText ? `${amountText}${unitText} ` : "";
            }
            return `<li><label><input type="checkbox"><span>${prefix}${ing.name}</span></label></li>`;
          })
          .join("");

        return `<h3>${group.heading}</h3><ul class="rc-ingredients-list">${itemsHtml}</ul>`;
      })
      .join("");

  const groupsHtml = buildIngredientGroups("metric");

  const instructionsHtml = recipe.instructions
    .map((step) => `<li>${step}</li>`)
    .join("");

  const notesHtml =
    recipe.notes || recipe.signOff
      ? `<section class="rc-section">
          ${recipe.notes ? `<h2>Notes</h2>` : ""}
          <div class="rc-notes-box">
            ${recipe.notes ? `<p>${recipe.notes}</p>` : ""}
            ${recipe.signOff ? `<p>${recipe.signOff}</p>` : ""}
          </div>
        </section>`
      : "";

  mountEl.innerHTML = `
    <article class="recipe-card-container">
      <header class="rc-header rc-header-split">
        <div class="rc-header-text">
          <h1 class="rc-title">${recipe.title}</h1>
          <p class="rc-subtitle">${recipe.subtitle}</p>
          <div class="rc-links">
            ${videoHtml}
            ${sourceHtml}
            ${decoHtml}
          </div>
        </div>
        ${photoHtml}
      </header>

      <div class="rc-times-bar">
        <div class="rc-time-item">
          <span class="rc-time-label">${i18n.panSizeLabel}</span>
          <span class="rc-time-value">${recipe.pan}</span>
        </div>
        ${
          recipe.bakeTime
            ? `<div class="rc-time-item"><span class="rc-time-label">${i18n.bakeTimeLabel}</span><span class="rc-time-value">${recipe.bakeTime}</span></div>`
            : ""
        }
        <div class="rc-time-item">
          <span class="rc-time-label">${i18n.servingsLabel}</span>
          <span class="rc-time-value">${recipe.servingsText}</span>
        </div>
      </div>

      <section class="rc-section">
        <div class="rc-ingredients-header">
          <h2>${i18n.ingredientsHeading}</h2>
          <div class="rc-unit-toggle" role="group" aria-label="Units">
            <button type="button" class="unit-btn active" data-unit="metric">${i18n.metricBtn}</button>
            <button type="button" class="unit-btn" data-unit="us">${i18n.usBtn}</button>
          </div>
        </div>
        <div id="rc-ingredients-wrap">${groupsHtml}</div>
      </section>

      <section class="rc-section">
        <h2>${i18n.instructionsHeading}</h2>
        <ol class="rc-instructions-list">${instructionsHtml}</ol>
      </section>

      ${notesHtml}
    </article>
  `;

  const wrap = mountEl.querySelector("#rc-ingredients-wrap");
  const unitBtns = mountEl.querySelectorAll(".unit-btn");
  unitBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      unitBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.getAttribute("data-unit") || "metric";
      if (wrap) wrap.innerHTML = buildIngredientGroups(mode);
    });
  });
}

// --- Navbar Dropdown Menu & Tool Navigation ---
const toolsMenuBtn = document.getElementById("tools-menu-btn");
const toolsDropdownMenu = document.getElementById("tools-dropdown-menu");

function closeToolsDropdown() {
  if (!toolsMenuBtn || !toolsDropdownMenu) return;
  toolsDropdownMenu.classList.remove("open");
  toolsMenuBtn.setAttribute("aria-expanded", "false");
}

if (toolsMenuBtn && toolsDropdownMenu) {
  toolsMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = toolsDropdownMenu.classList.toggle("open");
    toolsMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!toolsDropdownMenu.contains(event.target) && !toolsMenuBtn.contains(event.target)) {
      closeToolsDropdown();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeToolsDropdown();
    }
  });
}

document.querySelectorAll("[data-tool-href]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    const targetHref = trigger.getAttribute("data-tool-href");
    if (!targetHref) return;
    event.preventDefault();
    closeToolsDropdown();
    window.location.href = targetHref;
  });
});

function applySearchFilter(rawQuery, scrollToTop = false) {
  const query = (rawQuery || "").trim().toLowerCase();
  const resultsSection = document.getElementById("search-results-section");
  const resultsGrid = document.getElementById("search-results-grid");
  const heading = document.getElementById("search-results-heading");
  const frenchActive =
    typeof isFrench !== "undefined"
      ? Boolean(isFrench)
      : (document.documentElement.lang || "").toLowerCase().startsWith("fr");

  if (!query) {
    document.body.classList.remove("is-searching");
    if (resultsSection) resultsSection.style.display = "none";
    if (resultsGrid) resultsGrid.innerHTML = "";
    return;
  }

  document.body.classList.add("is-searching");
  if (resultsSection) resultsSection.style.display = "block";

  const allRecipes = getAllLocalizedRecipes();
  const latestIds = new Set(allRecipes.slice(0, 3).map((r) => r.id));
  const popularIds = new Set(getTopPopularRecipes().map((r) => r.id));
  const matches = allRecipes.filter((recipe) => {
    const haystack = [
      recipe.title,
      recipe.subtitle,
      recipe.meta,
      recipe.credit,
      ...(recipe.tags || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  if (resultsGrid) {
    resultsGrid.innerHTML = matches
      .map((item) => createRecipeCardHTML(item, popularIds.has(item.id), latestIds.has(item.id)))
      .join("");
    attachRecentClickListeners(resultsGrid);
  }

  if (heading) {
    heading.textContent =
      matches.length === 0
        ? (frenchActive
            ? `Aucune recette trouvée pour « ${rawQuery.trim()} »`
            : `No recipes found for "${rawQuery.trim()}"`)
        : (frenchActive
            ? `${matches.length} résultat${matches.length > 1 ? "s" : ""} pour « ${rawQuery.trim()} »`
            : `${matches.length} result${matches.length === 1 ? "" : "s"} for "${rawQuery.trim()}"`);
  }

  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function bindHubControls() {
  const recipeSearchInput = document.getElementById("recipe-search-input");
  const filterChips = document.querySelectorAll(".filter-chip");

  if (recipeSearchInput) {
    const form = recipeSearchInput.closest("form");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        applySearchFilter(recipeSearchInput.value, true);
      });
    }

    recipeSearchInput.addEventListener("input", (event) => {
      const inputEl = event.target;
      const trimmed = inputEl.value.trim();

      applySearchFilter(inputEl.value, false);

      if (!trimmed) {
        renderRecipesHub(false);
      }

      if (document.activeElement !== inputEl) {
        inputEl.focus({ preventScroll: true });
      }
    });

    recipeSearchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        applySearchFilter(event.target.value, true);
      }
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.getAttribute("data-filter") || "all";

      if (recipeSearchInput && recipeSearchInput.value.trim()) {
        recipeSearchInput.value = "";
        applySearchFilter("", false);
      }

      if (typeof renderPopularRecipes === "function") renderPopularRecipes();
      if (typeof renderRecipesHub === "function") renderRecipesHub(false);
      if (typeof renderRecentRecipes === "function") renderRecentRecipes();

      const targetId = chip.getAttribute("data-target");
      if (targetId) {
        const targetEl = document.getElementById(targetId);
        if (targetEl && targetEl.offsetParent !== null) {
          targetEl.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }
    });
  });
}

function initPage() {
  bindHubControls();
  if (typeof populateRecipeDropdowns === "function") populateRecipeDropdowns();
  if (typeof updateRecipeResizer === "function") updateRecipeResizer(true, false);
  if (typeof updatePanConverter === "function") updatePanConverter(false);
  renderPopularRecipes();
  renderHomeSections();
  renderRecipesHub(false);
  renderRecentRecipes();
  renderDynamicRecipePage();
  attachRecentClickListeners(document);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage);
} else {
  initPage();
}