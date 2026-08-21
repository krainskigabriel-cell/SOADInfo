const menuButton = document.querySelector("#menuButton");
const optionsPanel = document.querySelector("#optionsPanel");
const cardInfo = document.querySelector("#cardInfo");
const checkboxes = [...optionsPanel.querySelectorAll("input[type='checkbox']")];
const cards = [...cardInfo.querySelectorAll(".info-card")];

function updateCards() {
	const selectedSections = ["principal", ...checkboxes
		.filter((checkbox) => checkbox.checked)
		.map((checkbox) => checkbox.value)];

	cards.forEach((card) => {
		card.hidden = !selectedSections.includes(card.dataset.section);
	});

	cardInfo.style.setProperty("--card-count", selectedSections.length);
	const visibleCards = cards.filter((card) => !card.hidden);
	visibleCards.forEach((card, index) => {
		card.style.setProperty("--card-index", index);
		card.style.setProperty(
			"--background-position",
			`${visibleCards.length === 1 ? 0 : index * 100 / (visibleCards.length - 1)}%`
		);
	});
}

menuButton.addEventListener("click", () => {
	const isOpen = menuButton.getAttribute("aria-expanded") === "true";
	menuButton.setAttribute("aria-expanded", String(!isOpen));
	optionsPanel.hidden = isOpen;
});

checkboxes.forEach((checkbox) => checkbox.addEventListener("change", updateCards));
updateCards();
