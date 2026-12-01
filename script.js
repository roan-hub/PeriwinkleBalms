const scrollVideo = document.querySelector("[data-scroll-video]");

if (scrollVideo) {
  const allowsMotion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && allowsMotion) {
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          scrollVideo.play().catch(() => {});
        } else {
          scrollVideo.pause();
        }
      }
    }, { threshold: 0.35 });

    videoObserver.observe(scrollVideo);
  } else if (!("IntersectionObserver" in window) && allowsMotion) {
    scrollVideo.play().catch(() => {});
  }
}
