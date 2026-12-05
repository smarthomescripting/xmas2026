// Plays the ElevenLabs audio for any element with data-audio.
(function () {
  let current = null;

  function play(el) {
    if (current) { current.audio.pause(); current.el.classList.remove("playing"); }
    const audio = new Audio(el.dataset.audio);
    current = { audio, el };
    el.classList.add("loading");
    audio.addEventListener("playing", () => { el.classList.remove("loading"); el.classList.add("playing"); });
    audio.addEventListener("ended", () => el.classList.remove("playing"));
    audio.addEventListener("error", () => { el.classList.remove("loading", "playing"); el.classList.add("error"); });
    return audio.play().catch(() => el.classList.remove("loading"));
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button.speak");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    play(btn.closest("[data-audio]"));
  });

  // Try to read the door message aloud on load (browsers may block autoplay
  // until the user has interacted with the site; the button still works).
  const auto = document.querySelector(".autoplay[data-audio]");
  if (auto) play(auto);
})();
