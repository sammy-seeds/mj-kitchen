// Shared bits for every page: the masthead and a small element helper.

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
