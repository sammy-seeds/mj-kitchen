// Shared bits for every page: the masthead, recipe icons, and a small element helper.

function el(tag, className, text) {
  var e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
}

var ICON_SVG =
  '<svg class="icon" viewBox="0 0 96 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">' +
    // fork
    '<path d="M12 4v12M18 4v12M24 4v12M12 16c0 5 12 5 12 0M18 20v24"/>' +
    // plate
    '<circle cx="48" cy="24" r="19"/><circle cx="48" cy="24" r="12"/>' +
    // spoon
    '<ellipse cx="80" cy="13" rx="6" ry="9"/><path d="M80 22v22"/>' +
  '</svg>';

// Little line icons, one per kind of recipe. Set a recipe's icon: "name" to use one.
var RECIPE_ICONS = {
  sandwich:
    '<path d="M7 20c0-8 34-8 34 0z"/>' +
    '<path d="M6 25q3 3 6 0t6 0t6 0t6 0t6 0t6 0"/>' +
    '<path d="M7 30h34"/>' +
    '<path d="M7 34h34v3a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z"/>',
  shell:
    '<path d="M24 38L9 26C6 14 14 8 24 8s18 6 15 18z"/>' +
    '<path d="M24 38L15 11M24 38V8M24 38l9-27M24 38L9.5 20M24 38l14.5-18"/>' +
    '<path d="M19 38h10l-1 4h-8z"/>',
  drumstick:
    '<ellipse cx="29" cy="19" rx="12" ry="9" transform="rotate(-45 29 19)"/>' +
    '<path d="M22 27L13 36"/>' +
    '<circle cx="10" cy="35" r="3"/><circle cx="14" cy="39" r="3"/>',
  focaccia:
    '<rect x="6" y="12" width="36" height="25" rx="3"/>' +
    '<circle cx="14" cy="20" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="24" cy="20" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="34" cy="20" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="19" cy="29" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="29" cy="29" r="1.5" fill="currentColor" stroke="none"/>' +
    '<path d="M11 32q4-3 7-1M33 26q2-4 5-3"/>',
  leek:
    '<path d="M9 35L26 18M14 40L31 23"/>' +
    '<path d="M9 35q-1 6 5 5"/>' +
    '<path d="M10 39l-4 3M12 41l-2 4M8 37l-4 1"/>' +
    '<path d="M26 18L37 5M28.5 20.5L44 12M31 23L40 20"/>',
  bowl:
    '<path d="M6 24h36a18 15 0 0 1-36 0z"/>' +
    '<path d="M18 40h12"/>' +
    '<path d="M27 20L41 6M31 21L44 10"/>' +
    '<path d="M13 18q-2-3 0-6M19 18q-2-3 0-6"/>',
  mushroom:
    '<path d="M6 24C6 9 42 9 42 24z"/>' +
    '<path d="M18 24v10a6 6 0 0 0 12 0V24"/>' +
    '<circle cx="16" cy="18" r="2"/><circle cx="27" cy="14" r="2"/><circle cx="34" cy="19" r="1.5"/>',
  bagel:
    '<circle cx="24" cy="24" r="17"/>' +
    '<circle cx="24" cy="24" r="5"/>' +
    '<path d="M16 13l2 1M30 12l2-1M36 22l1 2M33 33l2 1M15 34l-1 2M11 24l1-2M24 36v2M22 11h2"/>',
  hoagie:
    '<path d="M5 30c0-14 38-14 38 0c0 5-38 5-38 0z"/>' +
    '<path d="M14 23l4 7M22 21l4 8M30 21l4 7"/>',
  cherries:
    '<circle cx="14" cy="35" r="7"/><circle cx="33" cy="36" r="7"/>' +
    '<path d="M15 28Q18 16 28 8M32 29Q30 18 28 8"/>' +
    '<path d="M28 8q9-3 13 4q-9 2-13-4z"/>',

  // Category icons
  wheat:
    '<path d="M24 44V12"/>' +
    '<path d="M24 12q-4-5 0-9q4 4 0 9z"/>' +
    '<path d="M24 20q-8-1-9-8q8 0 9 8zM24 20q8-1 9-8q-8 0-9 8z"/>' +
    '<path d="M24 28q-8-1-9-8q8 0 9 8zM24 28q8-1 9-8q-8 0-9 8z"/>' +
    '<path d="M24 36q-8-1-9-8q8 0 9 8zM24 36q8-1 9-8q-8 0-9 8z"/>',
  cloche:
    '<path d="M5 36h38"/>' +
    '<path d="M9 36a15 15 0 0 1 30 0"/>' +
    '<path d="M24 21v-3"/><circle cx="24" cy="15.5" r="2.5"/>' +
    '<path d="M15 29q2-4 6-5"/>',
  jar:
    '<rect x="15" y="6" width="18" height="6" rx="1.5"/>' +
    '<path d="M14 12h20v26a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z"/>' +
    '<rect x="18" y="22" width="12" height="9" rx="1"/>',
  scale:
    '<path d="M8 10h32"/>' +
    '<path d="M24 10v6"/>' +
    '<path d="M11 16h26l3 24H8z"/>' +
    '<circle cx="24" cy="29" r="6"/>' +
    '<path d="M24 29l3-3"/>'
};

function recipeIcon(name, className) {
  var body = RECIPE_ICONS[name];
  if (!body) return ICON_SVG;
  return '<svg class="' + (className || "ricon") + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
}

// A list of recipe links (icon, title, servings and time), sorted A to Z
function recipeList(recipes) {
  var ul = el("ul", "recipe-list");
  recipes.slice().sort(function (a, b) {
    return a.title.localeCompare(b.title);
  }).forEach(function (r) {
    var li = el("li");
    var a = el("a");
    a.href = "/r/" + r.slug;

    var badge = el("div", "thumb placeholder");
    badge.innerHTML = recipeIcon(r.icon);
    a.appendChild(badge);

    var info = el("div", "info");
    info.appendChild(el("div", "title", r.title));
    var bits = [r.serves, r.time].filter(Boolean);
    if (bits.length) info.appendChild(el("div", "sub", bits.join("  ·  ")));
    a.appendChild(info);

    li.appendChild(a);
    ul.appendChild(li);
  });
  return ul;
}

function renderMasthead(small) {
  var header = el("header", "masthead" + (small ? " small" : ""));
  var link = el("a");
  link.href = "/";
  link.innerHTML = ICON_SVG;
  link.appendChild(el("p", "name", window.SITE_NAME || "Recipes"));
  if (window.SITE_TAGLINE) link.appendChild(el("p", "tagline", window.SITE_TAGLINE));
  header.appendChild(link);
  document.body.insertBefore(header, document.body.firstChild);
}
