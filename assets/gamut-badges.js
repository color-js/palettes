// Which gamut badges the color scales show: "p3" (anything outside sRGB, the
// default), "gt-p3" (only colors outside P3) or "none".
// The actual hiding is done in CSS, off the root's `data-gamut-badges`.

const DEFAULT = "p3";
const PARAM = "badges";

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

apply(new URL(location.href).searchParams.get(PARAM) ?? DEFAULT);

for (let select of selects) {
	select.addEventListener("change", () => {
		let value = apply(select.value);

		// Re-read the URL, since other scripts on the page write params too
		let params = new URL(location.href).searchParams;
		if (value === DEFAULT) {
			params.delete(PARAM);
		}
		else {
			params.set(PARAM, value);
		}

		history.replaceState(null, "", `?${params}${location.hash}`);
	});
}
