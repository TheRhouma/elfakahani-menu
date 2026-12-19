const searchInput = document.querySelector("#menu-search");
const searchableItems = [...document.querySelectorAll(".menu-card, .formula-card")];
const noResults = document.querySelector("#no-results");
const searchStatus = document.querySelector("#search-status");

function filterMenu() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  let visible = 0;
  searchableItems.forEach((item) => {
    const matches = item.textContent.toLocaleLowerCase("fr").includes(query);
    item.hidden = !matches;
    if (matches) visible++;
  });
  document.querySelectorAll(".menu-section").forEach((section) => {
    const cards = [...section.querySelectorAll(".menu-card, .formula-card")];
    section.hidden = cards.length > 0 && cards.every((card) => card.hidden);
  });
  noResults.hidden = visible !== 0;
  searchStatus.textContent = query ? `${visible} résultat(s)` : "";
}

searchInput.addEventListener("input", filterMenu);
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    filterMenu();
    searchInput.blur();
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
