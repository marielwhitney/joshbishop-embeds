const heroVideo = document.querySelector(".hero-video");
const videoToggle = document.querySelector(".video-toggle");

if (heroVideo && videoToggle) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let heroIsVisible = true;
  let userPaused = false;

  const updateToggle = () => {
    videoToggle.textContent = heroVideo.paused
      ? "Play background video"
      : "Pause background video";
    videoToggle.setAttribute("aria-pressed", String(userPaused));
  };

  const updateHeroPlayback = () => {
    if (heroIsVisible && !document.hidden && !reducedMotion.matches && !userPaused) {
      heroVideo.play().catch(updateToggle);
    } else {
      heroVideo.pause();
    }
    videoToggle.hidden = reducedMotion.matches || Boolean(heroVideo.error);
    updateToggle();
  };

  videoToggle.addEventListener("click", () => {
    userPaused = !heroVideo.paused;
    updateHeroPlayback();
  });
  heroVideo.addEventListener("play", updateToggle);
  heroVideo.addEventListener("pause", updateToggle);
  heroVideo.addEventListener("error", updateHeroPlayback);

  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(([entry]) => {
      heroIsVisible = entry.isIntersecting;
      updateHeroPlayback();
    });
    heroObserver.observe(heroVideo.closest(".hero"));
  }

  document.addEventListener("visibilitychange", updateHeroPlayback);
  reducedMotion.addEventListener("change", updateHeroPlayback);
  updateHeroPlayback();
}
