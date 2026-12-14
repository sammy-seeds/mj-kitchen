// All of the recipes live in this one file.
//
// Each recipe looks like this (everything but slug, title and ingredients
// is optional):
//
// {
//   slug: "lasagna",                    // end of the magnet link: /r/lasagna
//   title: "Lasagna",
//   category: "dinners",                // one of the CATEGORIES slugs below
//   serves: "8 servings",
//   time: "1 hour 30 minutes",
//   icon: "bowl",                       // sandwich, shell, drumstick, focaccia, leek,
//                                       // bowl, mushroom, bagel, hoagie, cherries
//   ingredients: [
//     "## Sauce",                       // a line starting with ## is a small heading
//     "1 lb ground beef"
//   ],
//   steps: [
//     "Brown the beef."                 // ## headings work here too
//   ],
//   notes: [
//     "Double the sauce if you like it saucy."
//   ]
// },

window.SITE_NAME = "From Sam's Kitchen";

// Each category gets its own magnet: /c/breads, /c/dinners, /c/sauces
window.CATEGORIES = [
  { slug: "breads",  title: "Breads",             icon: "wheat" },
  { slug: "dinners", title: "Dinners",            icon: "cloche" },
  { slug: "sauces",  title: "Sauces & Marinades", icon: "jar" }
];

window.RECIPES = [
  {
    slug: "portobello",
    category: "dinners",
    icon: "sandwich",
    title: "Portobello Sandwich",
    serves: "2 servings",
    time: "1 hour 30 minutes",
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
  },

  {
    slug: "scallops",
    category: "dinners",
    icon: "shell",
    title: "Charisse's “Scallops”",
    serves: "2 to 4 servings",
    time: "30 minutes",
    ingredients: [
      "6 large king oyster mushrooms, sliced 1-inch thick",
      "1 cup vegetable broth, hot",
      "2 tbsp white miso",
      "1 tbsp soy sauce",
      "1 tbsp olive oil",
      "3 tbsp chopped parsley",
      "## Lemon Butter Sauce",
      "3 tbsp butter",
      "2 garlic cloves, minced",
      "1 lemon, juiced",
      "Sea salt and black pepper, to taste",
      "2 tbsp chopped fresh parsley"
    ],
    steps: [
      "With a vegetable brush, remove any dirt or debris from the mushrooms and slice off the woody ends and mushroom caps. Save the caps to use for another recipe like a stir-fry.",
      "Slice the stems into 1-inch long pieces.",
      "In a large mixing bowl or Tupperware, whisk together the hot vegetable broth, white miso, soy sauce or gluten-free tamari, and olive oil. Whisk until the miso has dissolved in the hot broth.",
      "Add the mushrooms and marinate for 15 minutes to 2 hours. Overnight is preferred.",
      "After your mushrooms have marinated, melt 1 tbsp vegan butter in a large skillet over medium-high heat.",
      "Working in batches, place the marinated mushrooms flat side down and brown for 6 to 8 minutes on each side. Set aside and keep warm.",
      "To make the garlic butter sauce, melt 2 tbsp vegan butter in the same skillet.",
      "Add the garlic and cook, stirring frequently, for 1 minute or until fragrant.",
      "Stir in the lemon juice and season with salt and pepper to taste.",
      "Garnish with parsley, if desired."
    ]
  },

  {
    slug: "gochujang-chicken",
    category: "sauces",
    icon: "drumstick",
    title: "Gochujang Chicken Marinade",
    ingredients: [
      "1 garlic clove, minced",
      "1 tbsp ginger, grated",
      "1 tbsp soy sauce",
      "1 tbsp gochujang",
      "1 tbsp neutral oil",
      "1 tbsp honey or maple syrup (add more or less to taste)",
      "Scrunch of cracked black pepper"
    ]
  },

  {
    slug: "focaccia",
    category: "breads",
    icon: "focaccia",
    title: "No-Fuss Focaccia",
    serves: "One 9x13\" loaf",
    time: "1 hour 30 minutes",
    ingredients: [
      "60g olive oil, divided",
      "340g water, warm",
      "8g table salt",
      "420g all-purpose flour",
      "1 tbsp instant yeast",
      "13g olive oil, for drizzling"
    ],
    steps: [
      "Use non-stick vegetable oil spray to lightly grease a 9 x 13 inch pan. Drizzle about 25g of the olive oil atop the spray. The spray keeps the bread from sticking, while the olive oil gives the bottom crust great flavor and a bit of crunch.",
      "Weigh your flour and combine the remaining 35g of olive oil with the rest of the dough ingredients. Beat at high speed with an electric mixer for 60 seconds.",
      "Scoop the sticky batter into the prepared pan, cover the pan, and let it rise at room temperature for 60 minutes. It should be quite puffy, but not fragile-looking.",
      "While the dough is rising, preheat the oven to 375°F.",
      "Gently poke the dough all over with your index finger.",
      "Drizzle it lightly with olive oil, and sprinkle with flaky salt and/or the dried herbs of your choice, if desired.",
      "Bake the bread until it's golden brown, 25 to 30 minutes.",
      "Remove it from the oven, wait 5 minutes, then turn it out of the pan onto a rack. Serve warm or at room temperature."
    ]
  },

  {
    slug: "leek-chicken",
    category: "dinners",
    icon: "leek",
    title: "Leek, Potato & Butter Bean Chicken",
    serves: "1 serving",
    ingredients: [
      "1 chicken thigh, cut into 2",
      "1 leek, finely chopped",
      "2 garlic cloves, finely chopped",
      "2 potatoes, roughly chopped",
      "2 tbsp white wine vinegar",
      "1 can butter beans, plus 1 can of water",
      "1 tbsp miso paste",
      "Salt and pepper to taste",
      "## Gremolata",
      "½ bunch parsley",
      "Juice and zest of 1 lemon",
      "1 garlic clove, grated",
      "2 tbsp olive oil, or enough to get the consistency you like",
      "Pinch of salt",
      "## Potato Skins",
      "Skins of the two potatoes",
      "1 tbsp olive oil"
    ],
    steps: [
      "Pat dry and season the chicken on both sides.",
      "Fry in olive oil, skin side down, with a protein press on top. Once crispy, flip and cook the other side for 1 minute. Remove from the pan.",
      "Add the leeks with a pinch of salt and sauté until soft. Add the potato and cook for a further 5 minutes before adding the garlic and white wine vinegar and cooking for a further 5 minutes.",
      "Add the butter beans, water, miso paste, and pepper. Stir.",
      "Remove about 1½ cups of the mixture and let it cool.",
      "Place the chicken back on top and cook in the oven for 15 minutes at 160°C (about 320°F).",
      "While that's cooking, make the gremolata. Finely chop the parsley and grate in the garlic and lemon zest. Add the salt and olive oil and mix.",
      "Add the lemon juice to the cooled mixture, then blend until silky smooth. That's your purée.",
      "Mix the potato skins with olive oil, salt, and pepper. Roast in the oven until golden and crisp.",
      "Assemble by spooning the purée on the bottom of a plate. Add your chicken and the butter bean, potato, and leek mixture, then drizzle on the gremolata and finish with the potato skins."
    ],
    notes: [
      "Weigh the chicken down like the recipe says.",
      "Added onion powder and garlic powder.",
      "For 2x this recipe: 4 chicken thighs, 4 tbsp vinegar, ½ tsp bouillon.",
      "Don't crowd the skins.",
      "Add just a little lemon juice to the gremolata."
    ]
  },

  {
    slug: "gochujang-bowls",
    category: "dinners",
    icon: "bowl",
    title: "Creamy Gochujang Brothy Rice Bowls + Crispy Miso Sesame Beef",
    serves: "4 servings",
    ingredients: [
      "## For the Gochujang Broth",
      "¼ cup gochujang",
      "1 cup low fat cottage cheese",
      "3 cups chicken broth",
      "## For the Crispy Beef",
      "1 lb extra lean ground beef",
      "2 tbsp maple syrup",
      "2 tbsp coconut aminos",
      "2 tbsp rice vinegar",
      "1 tbsp toasted sesame oil",
      "1 tbsp white miso paste",
      "4 green onions, thinly sliced, white and green parts separated",
      "## For Serving",
      "2 bags (10 oz each) frozen jasmine rice, or 4 cups steamed rice",
      "Cucumbers, sliced green onion, toasted sesame seeds or chili onion crunch"
    ],
    steps: [
      "Blend the cottage cheese, broth, and gochujang together. Add to a saucepan over low heat. Stir occasionally.",
      "Heat a nonstick pan over medium-high heat with cooking spray or a teaspoon of olive oil before adding the ground beef. Brown one side for 2 to 3 minutes before breaking apart and fully cooking.",
      "While the beef cooks, mix the maple syrup, rice vinegar, coconut aminos, sesame oil, miso paste, and white parts of the green onions together.",
      "Add the sauce to the cooked beef, stir together, and cook for another 1 to 2 minutes untouched until the sauce begins to caramelize on the bottom. It should be nicely browned and crispy.",
      "Divide the rice among bowls, ladle the broth over, and top with the ground beef. Garnish with diced cucumber, the green parts of the green onions, and toasted sesame seeds."
    ],
    notes: [
      "Low fat coconut milk works instead of broth too. Have fun with it!"
    ]
  },

  {
    slug: "orzo-risotto",
    category: "dinners",
    icon: "mushroom",
    title: "30 Minute Mushroom Orzo Risotto",
    serves: "6 servings",
    time: "30 minutes",
    ingredients: [
      "2 tbsp olive oil",
      "1 small onion, diced",
      "2 cups mushrooms",
      "½ tsp salt",
      "½ tsp pepper",
      "3 to 4 garlic cloves, minced",
      "1 lb (16 oz) orzo pasta",
      "½ cup white wine",
      "5 cups vegetable broth",
      "1 cup grated Parmesan"
    ],
    steps: [
      "Heat 2 tbsp olive oil over medium-high and add the onion, mushrooms, garlic, salt, and pepper, stirring constantly for 2 minutes.",
      "Add the dry orzo to the pan and stir constantly for around 2 minutes to toast the pasta.",
      "Pour in the white wine and stir until it's cooked down and mostly absorbed.",
      "Pour 2 cups of broth into the pot and keep stirring, making sure nothing sticks to the bottom.",
      "After the liquid has been absorbed, add the other 3 cups and keep stirring occasionally until the liquid is absorbed, around 10 minutes.",
      "Turn off the heat and mix the Parmesan into the pasta."
    ]
  },

  {
    slug: "bagels",
    category: "breads",
    icon: "bagel",
    title: "New York Style Bagels",
    serves: "8 bagels",
    time: "2 hours 55 minutes",
    ingredients: [
      "## Everything Bagels",
      "297g (1⅓ cups) water",
      "10g (1 tbsp) active dry yeast",
      "23g (1½ tbsp) granulated sugar",
      "500g (3½ cups) bread flour, plus extra for bench flour",
      "6g (1½ tsp) kosher salt",
      "Neutral oil or cooking spray, for greasing",
      "2 tbsp garlic flakes",
      "2½ tbsp onion flakes",
      "1½ tbsp white sesame seeds",
      "1 tbsp poppy seeds",
      "1 tbsp black sesame seeds",
      "1½ tsp flaky sea salt",
      "1 large egg, whisked",
      "## Toppings",
      "Cream cheese",
      "Sliced tomato",
      "Capers, drained",
      "Thinly sliced lox",
      "Thinly sliced red onion",
      "Dill fronds"
    ],
    steps: [
      "Warm the water to about 90°F (32°C). Stir in the yeast and sugar to combine and let rest for 10 minutes, or until the yeast is puffed and foaming on top.",
      "In a large bowl, mix together the flour and salt.",
      "Stir the yeast mixture one more time, then pour it into the flour. Use your hand to mix everything together until a shaggy dough forms.",
      "Turn the dough out onto a clean work surface, removing any bits of flour that haven't been incorporated yet. Knead by pulling the dough toward you with your palm, letting it fold over itself, then pushing it away from you against the work surface. Repeat for 10 minutes or until the dough is smooth and silky.",
      "After kneading, fold the sides of the dough underneath itself and form it into a ball. Place it seam side down and turn it in a circular motion between your palms, keeping constant contact with the work surface, until it becomes a taut ball.",
      "Lightly grease a large bowl with oil, add the dough, turning it to coat in the oil, and cover with a damp towel. Let rise at room temperature for 1 hour or until doubled in size.",
      "Once the dough has doubled, punch it down in the center to deflate.",
      "Turn the dough out onto a lightly floured work surface and use a bench scraper to divide it into 8 equal pieces. It's easiest to cut it in half, then cut each half in half, then each of those in half again.",
      "Take one piece and fold all the corners up over itself to meet in the center. Turn it seam side down onto a clean work surface and cup it with your palm. Keeping constant contact with the surface, move your hand and the dough in a circular motion to make a taut ball. Repeat with the rest of the dough.",
      "Lightly flour a baking sheet and place the dough balls on it, evenly spaced. Cover with a damp towel and let rest at room temperature for 10 minutes.",
      "In a small bowl, combine the onion flakes, garlic flakes, sesame seeds, poppy seeds, and sea salt. Set aside.",
      "Working with one dough ball at a time, make the bagel hole. Lightly flour your thumb and index finger, then lift one dough ball off the baking sheet. Put your thumb on the top center and your index finger on the bottom center, and pinch them together to make the hole. Put your other index finger through the opening and turn the dough around your fingers, stretching it lightly until the hole is about 1 inch (2.5 cm) across. Repeat with the rest, leaving the bagels on the floured baking sheet while you work.",
      "Preheat your oven to 425°F (218°C).",
      "Bring a large pot of water to a boil, then reduce to a gentle simmer.",
      "Lightly grease two baking sheets with oil and set them next to the pot.",
      "Using a spider or small strainer, gently drop the bagels into the water one at a time. Work in batches with a single layer of bagels, leaving room for them to expand. Gently boil for 1 to 2 minutes per side. Drain off excess water as you remove them and place them on the greased baking sheets, 4 per sheet. Repeat with the remaining bagels.",
      "Brush the tops of the bagels with the egg wash and sprinkle the everything bagel seasoning over the top.",
      "Bake for 20 minutes or until golden brown and cooked through. Let cool slightly before cutting.",
      "Top with your favorite toppings and serve."
    ],
    notes: [
      "For best results, use the gram measurements."
    ]
  },

  {
    slug: "hoagie-rolls",
    category: "breads",
    icon: "hoagie",
    title: "Best Super Soft and Chewy Hoagie Rolls",
    serves: "6 servings",
    time: "2 hours 25 minutes",
    ingredients: [
      "3½ to 4 cups bread flour (448 to 512g)",
      "1¼ cups plus 2 tbsp to 1½ cups warm water, 110 to 115°F (308 to 355g)",
      "2 tbsp sugar (25g)",
      "1 packet instant yeast (2¼ tsp, 7g)",
      "1 tsp kosher salt (6g)",
      "4 tbsp cold unsalted butter, cubed (56g)"
    ],
    steps: [
      "## Using active dry yeast? Start here",
      "If using active dry yeast (not instant), proof the yeast first. Add the yeast, sugar, and ¼ cup plus 2 tbsp of the warm water to the bowl of a stand mixer.",
      "Using a whisk or spoon, mix and set aside for 5 to 10 minutes, or until the yeast has bubbled quite a bit.",
      "Fit the stand mixer with the dough hook. In the same bowl as the yeast mixture, add 2 cups of flour and the remaining cup of water. Start on low and mix for 4 minutes.",
      "Go to step 1 of Recipe Continuation below.",
      "## Using instant yeast? Start here",
      "In the bowl of a stand mixer fitted with the dough hook, add 2 cups of flour, the water, sugar, and instant yeast. Start on low and mix for 4 minutes.",
      "Go to step 1 of Recipe Continuation below.",
      "## Recipe Continuation",
      "Add the salt and the remaining flour 1 cup at a time, and mix for 5 to 6 minutes until the dough is slack. The mixer should be on medium speed by now. If the dough isn't slack after 5 to 6 minutes, add up to ¼ cup more water (up to a full 1½ cups total), one tablespoon at a time. How much depends on how humid your room is.",
      "Add the butter 1 tbsp at a time, mixing until it's almost fully melded in before adding the next. In total, mix for 1 to 3 minutes, or until the dough comes back together and pulls completely away from the sides with a smooth, shiny surface. Transfer to a greased, covered bowl and let it double in size, about 1 hour.",
      "Punch the dough down and place it on a very lightly floured board. Divide into 4 to 8 pieces and shape. Use as little flour as possible when shaping, since more flour makes tougher hoagies. Transfer to a parchment-lined tray and cover with lightly sprayed plastic wrap. Let rise again until almost doubled, about 30 to 45 minutes. Do NOT overproof them or they'll fall flat.",
      "Preheat the oven to 375°F (190°C). If you want to slash the bread, use a lame. If you like, brush with a coating of your choice, then bake for 16 to 23 minutes or until golden brown. To check doneness, the internal temperature should be 200°F (93°C).",
      "Let cool before cutting with a good bread knife."
    ]
  },

  {
    slug: "cherry-chutney",
    category: "sauces",
    icon: "cherries",
    title: "Cherry Chutney",
    ingredients: [
      "¼ cup balsamic vinegar",
      "¼ cup apple cider vinegar",
      "⅓ cup brown sugar",
      "½ cup diced shallots",
      "2 garlic cloves, minced",
      "2 cups cherries, roughly chopped"
    ],
    steps: [
      "Soften the shallots.",
      "Add the garlic.",
      "Add everything else and reduce."
    ]
  }
];
