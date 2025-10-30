// simple counter animation for stats on home
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat");
  const speed = 28;

  const animate = (el) => {
    const target = +el.getAttribute("data-target");
    const curr = +el.innerText.replace(/,/g, "");
    const step = Math.ceil(target / speed);
    if (curr < target) {
      el.innerText = (curr + step).toLocaleString();
      requestAnimationFrame(() => animate(el));
    } else {
      el.innerText = target.toLocaleString();
    }
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => io.observe(c));
});
