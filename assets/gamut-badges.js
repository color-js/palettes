// Which gamut badges color scales and charts show: "p3" (anything outside sRGB,
// the default), "gt-p3" (only colors outside P3) or "none".
// This is a site-wide preference, so it is remembered across pages.
// The actual hiding is done in CSS, off the root's `data-gamut-badges`.

const DEFAULT = "p3";
const KEY = "gamut-badges";

let selects = [...document.querySelectorAll(".gamut-badges select")];

function apply (value) {
	if (!selects[0]?.querySelector(`option[value="${CSS.escape(value)}"]`)) {
		value = DEFAULT;
	}

	document.documentElement.dataset.gamutBadges = value;

	for (let select of selects) {
		select.value = value;
	}

	return value;
}

apply(localStorage.getItem(KEY) ?? DEFAULT);

for (let select of selects) {
	select.addEventListener("change", () => {
		localStorage.setItem(KEY, apply(select.value));
	});
}

// Keep other open tabs in sync
window.addEventListener("storage", evt => {
	if (evt.key === KEY) {
		apply(evt.newValue ?? DEFAULT);
	}
});
