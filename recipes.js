// All of the recipes live in this one file.
//
// Each recipe looks like this (everything but slug, title, ingredients
// and steps is optional):
//
// {
//   slug: "lasagna",                    // end of the magnet link: /r/lasagna
//   title: "Lasagna",
//   serves: "8 servings",
//   time: "1 hour 30 minutes",
//   photo: "/photos/lasagna.jpg",       // framed photo next to ingredients
//   ingredients: [
//     "## Sauce",                       // a line starting with ## is a small heading
//     "1 lb ground beef"
//   ],
//   steps: [
//     "Brown the beef."
//   ]
// },

window.SITE_NAME = "From Sam's Kitchen";
window.SITE_TAGLINE = "Where good food meets loud opinions";

window.RECIPES = [
  {
    slug: "portobello",
    title: "Portobello Sandwich",
    serves: "2 servings",
    time: "1 hour 30 minutes",
    photo: "/photos/portobello-mj.jpg",
    ingredients: [
      "4 large portobello caps",
      "¼ cup balsamic vinegar",
      "¼ cup soy sauce",
      "¼ cup olive oil",
      "2 tbsp garlic, minced",
      "1 medium yellow onion",
      "2 tbsp butter",
      "2 tbsp olive oil",
      "2 rolls of your choosing",
      "8 oz Gouda cheese, sliced",
      "8 oz arugula",
      "4 tbsp garlic aioli"
    ],
    steps: [
      "Remove the gills from the portobello caps and cut into 1-inch pieces.",
      "In a Ziploc bag, combine the mushrooms, balsamic, soy sauce, olive oil, and minced garlic. Allow mushrooms to marinate for at least 1 hour in the refrigerator.",
      "While the mushrooms marinate, slice the onions thinly.",
      "Heat your favorite pan on medium-low heat.",
      "Heat up 1 tbsp olive oil in the pan and add 1 tbsp butter.",
      "Caramelize the onion in the pan, stirring constantly for 20 minutes.",
      "Transfer onions into a bowl on the side.",
      "Once mushrooms are marinated, drain and discard all the liquid.",
      "In the onion pan, cook the mushrooms over medium-low heat for around 10 minutes.",
      "Slice your rolls, place on a baking sheet and place your cheese on both sides of the rolls.",
      "Once the mushrooms are halfway cooked, place the cheesed rolls on the middle rack of your oven with the broiler on medium/high.",
      "Once the mushrooms are nicely browned, feed one to Charisse to ask if they're done.",
      "Assemble your sandwich with mushrooms, onions, arugula, and garlic aioli."
    ]
  }
];
