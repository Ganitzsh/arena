// Everything works without this file: the links always lead to the latest release.

// The trailer plays in the page. YouTube is only contacted once someone presses play.
{
	const film = document.querySelector("[data-video]");
	film.addEventListener("click", (event) => {
		if (event.ctrlKey || event.metaKey || event.shiftKey) return;
		event.preventDefault();
		const player = document.createElement("iframe");
		player.src = `https://www.youtube-nocookie.com/embed/${film.dataset.video}?autoplay=1&rel=0`;
		player.title = "Arena trailer";
		player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
		player.allowFullscreen = true;
		player.referrerPolicy = "strict-origin-when-cross-origin";
		player.className = "film";
		film.replaceWith(player);
		player.focus();
	});
}

// Which version that is, and how big: asked from GitHub, so a release needs no change here.
fetch("https://api.github.com/repos/Ganitzsh/arena/releases/latest")
	.then((answer) => answer.ok ? answer.json() : Promise.reject(answer.status))
	.then((release) => {
		for (const place of document.querySelectorAll("[data-version]"))
			place.textContent = ` (${release.tag_name.replace(/^v/, "")})`;
		for (const place of document.querySelectorAll("[data-size]")) {
			const file = release.assets.find((asset) => asset.name === place.dataset.size);
			if (file) place.textContent = `, ${Math.round(file.size / 1e6)} MB`;
		}
	})
	.catch(() => {});
